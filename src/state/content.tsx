import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { KITABS } from '../data/kitabs';
import { SEED_ENTRIES } from '../data/seed';
import type { Entry, EntryContent, Kitab } from '../data/schema';
import { supabase } from '../lib/supabase';
import { load, save } from '../lib/storage';
import { useAuth } from './auth';
import { entryFromRow, mergeWithBundled, type EntryRow } from './merge';

/*
  Where content comes from
  - Signed in with Supabase → `kitabs` + `entries` tables, refreshed live via Realtime
    whenever an admin publishes.
  - Guest / demo / no keys → bundled seed (src/data) plus local edits made in
    demo-mode Admin Studio, kept in localStorage under `content-local-v1`.
*/

export type ContentSource = 'supabase' | 'local';

interface LocalEdits {
  entries: Record<string, Entry>;
  deleted: string[];
  kitabs: Record<string, Kitab>;
}
const EMPTY_EDITS: LocalEdits = { entries: {}, deleted: [], kitabs: {} };

interface ContentValue {
  kitabs: Kitab[];
  entries: Entry[];
  entriesFor: (kitabId: string) => Entry[];
  kitabById: (id: string) => Kitab | undefined;
  source: ContentSource;
  loading: boolean;
  error: string | null;
  saveEntry: (e: Entry) => Promise<Entry | null>;
  deleteEntry: (id: string) => Promise<boolean>;
  saveKitab: (k: Kitab) => Promise<boolean>;
  reload: () => Promise<void>;
}

const Ctx = createContext<ContentValue | null>(null);

/* ---------- row mapping ---------- */

interface KitabRow {
  id: string;
  title: string;
  title_ar: string;
  subject: Kitab['subject'];
  tab_style: Kitab['tabStyle'];
  entry_label: string;
  exam_date: string;
  pages: string;
  syllabus: string;
  exam_format: string[];
  position: number;
}

const laterDate = (a: string, b?: string) => (b && b > a ? b : a);

const kitabFromRow = (r: KitabRow): Kitab => ({
  id: r.id,
  title: r.title,
  titleArabic: r.title_ar,
  subject: r.subject,
  tabStyle: r.tab_style,
  entryLabel: r.entry_label,
  // A rescheduled (later) date shipped in the code wins over an older one stored in Supabase.
  examDate: laterDate(r.exam_date, KITABS.find((k) => k.id === r.id)?.examDate),
  pages: r.pages,
  syllabus: r.syllabus,
  examFormat: r.exam_format ?? [],
  position: r.position,
});
export const kitabToRow = (k: Kitab): KitabRow => ({
  id: k.id,
  title: k.title,
  title_ar: k.titleArabic,
  subject: k.subject,
  tab_style: k.tabStyle,
  entry_label: k.entryLabel,
  exam_date: k.examDate,
  pages: k.pages,
  syllabus: k.syllabus,
  exam_format: k.examFormat,
  position: k.position,
});
export function entryContent(e: Entry): EntryContent {
  const content: Partial<Entry> = { ...e };
  delete content.id;
  delete content.kitabId;
  delete content.position;
  return content as EntryContent;
}

const byPos = <T extends { position: number }>(a: T, b: T) => a.position - b.position;

export function newId(): string {
  try {
    return crypto.randomUUID();
  } catch {
    return 'e' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }
}

/* ---------- provider ---------- */

export function ContentProvider({ children }: { children: ReactNode }) {
  const { status } = useAuth();
  const live = !!supabase && status === 'signed-in';

  const [edits, setEdits] = useState<LocalEdits>(() => load('content-local-v1', EMPTY_EDITS));
  const [remote, setRemote] = useState<{ kitabs: Kitab[]; entries: Entry[] } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => save('content-local-v1', edits), [edits]);

  const reload = useCallback(async () => {
    if (!supabase || !live) return;
    setLoading(true);
    const [k, e] = await Promise.all([
      supabase.from('kitabs').select('*').order('position'),
      supabase.from('entries').select('id,kitab_id,position,content,updated_by').order('position'),
    ]);
    setLoading(false);
    if (k.error || e.error) {
      setError((k.error ?? e.error)!.message);
      return;
    }
    setError(null);
    setRemote({
      kitabs: (k.data as KitabRow[]).map(kitabFromRow),
      entries: mergeWithBundled(e.data as EntryRow[]),
    });
  }, [live]);

  useEffect(() => {
    if (!live) {
      setRemote(null);
      return;
    }
    reload();
    const ch = supabase!
      .channel('content-live')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'entries' }, () => reload())
      .on('postgres_changes', { event: '*', schema: 'public', table: 'kitabs' }, () => reload())
      .subscribe();
    return () => {
      supabase!.removeChannel(ch);
    };
  }, [live, reload]);

  const local = useMemo(() => {
    const kitabs = KITABS.map((k) => edits.kitabs[k.id] ?? k);
    const seedIds = new Set(SEED_ENTRIES.map((e) => e.id));
    const entries = [
      ...SEED_ENTRIES.map((e) => edits.entries[e.id] ?? e),
      ...Object.values(edits.entries).filter((e) => !seedIds.has(e.id)),
    ].filter((e) => !edits.deleted.includes(e.id));
    return { kitabs, entries };
  }, [edits]);

  // Signed in but the tables are still empty (fresh project) → fall back to the bundled kitab list.
  // Books shipped in src/data but not yet in Supabase are added; Supabase rows (dates edited by admins) win.
  const data =
    live && remote
      ? {
          kitabs: [...remote.kitabs, ...KITABS.filter((k) => !remote.kitabs.some((r) => r.id === k.id))],
          entries: remote.entries,
        }
      : local;
  const kitabs = useMemo(() => data.kitabs.slice().sort(byPos), [data.kitabs]);
  const entries = useMemo(() => data.entries.slice().sort(byPos), [data.entries]);

  const entriesFor = useCallback((kitabId: string) => entries.filter((e) => e.kitabId === kitabId), [entries]);
  const kitabById = useCallback((id: string) => kitabs.find((k) => k.id === id), [kitabs]);

  const saveEntry = async (e: Entry): Promise<Entry | null> => {
    if (live) {
      const row = { id: e.id, kitab_id: e.kitabId, position: e.position, content: entryContent(e) };
      const { data: saved, error: err } = await supabase!.from('entries').upsert(row).select('id,kitab_id,position,content').single();
      if (err) {
        setError(err.message);
        return null;
      }
      await reload();
      return entryFromRow(saved as EntryRow);
    }
    setEdits((s) => ({ ...s, entries: { ...s.entries, [e.id]: e }, deleted: s.deleted.filter((d) => d !== e.id) }));
    return e;
  };

  const deleteEntry = async (id: string): Promise<boolean> => {
    if (live) {
      const bundled = SEED_ENTRIES.find((x) => x.id === id);
      const { error: err } = bundled
        ? await supabase!
            .from('entries')
            .upsert({ id, kitab_id: bundled.kitabId, position: bundled.position, content: { title: bundled.title, hidden: true } })
        : await supabase!.from('entries').delete().eq('id', id);
      if (err) {
        setError(err.message);
        return false;
      }
      await reload();
      return true;
    }
    setEdits((s) => {
      const rest = { ...s.entries };
      delete rest[id];
      return { ...s, entries: rest, deleted: [...s.deleted, id] };
    });
    return true;
  };

  const saveKitab = async (k: Kitab): Promise<boolean> => {
    if (live) {
      const { error: err } = await supabase!.from('kitabs').upsert(kitabToRow(k));
      if (err) {
        setError(err.message);
        return false;
      }
      await reload();
      return true;
    }
    setEdits((s) => ({ ...s, kitabs: { ...s.kitabs, [k.id]: k } }));
    return true;
  };

  const value: ContentValue = {
    kitabs,
    entries,
    entriesFor,
    kitabById,
    source: live ? 'supabase' : 'local',
    loading,
    error,
    saveEntry,
    deleteEntry,
    saveKitab,
    reload,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useContent(): ContentValue {
  const v = useContext(Ctx);
  if (!v) throw new Error('useContent outside ContentProvider');
  return v;
}
