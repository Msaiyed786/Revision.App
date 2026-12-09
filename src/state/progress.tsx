import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { Entry, ExamPrompt } from '../data/schema';
import { supabase } from '../lib/supabase';
import { load, save } from '../lib/storage';
import { dayStreak, todayISO } from '../lib/dates';
import { useAuth } from './auth';
import { useContent } from './content';

/*
  Progress
  - Kept in localStorage per user (`progress-v3:<userId|guest|demo>`), so the app
    works offline and for guests.
  - When signed in with Supabase it is mirrored to `user_progress` (one row per
    student): the full `data` jsonb plus summary columns the leaderboard reads.
  - Scratchpad drafts stay on the device only.
*/

export interface PromptGrade {
  entryId: string;
  kitabId: string;
  earned: number;
  total: number;
  /** Criterion ids the student did not tick → Needs Revision. */
  missed: string[];
  at: number;
}
/** key `${entryId}:${promptId}` → latest self-grade */
export type GradeMap = Record<string, PromptGrade>;

export interface GameRecord {
  bestPerfect: number;
  rounds: number;
  plays: number;
}

export interface ProgressData {
  grades: GradeMap;
  game: { bestStreak: number; currentStreak: number; perEntry: Record<string, GameRecord> };
  /** ISO days with any activity (last 120 kept). */
  activeDays: string[];
  /** Exam Prep → Key Terms: term ids (`kitabId:term`) the student has marked memorised. */
  memorised?: Record<string, true>;
  updatedAt: number;
}

const EMPTY: ProgressData = { grades: {}, game: { bestStreak: 0, currentStreak: 0, perEntry: {} }, activeDays: [], updatedAt: 0 };

export const gradeKey = (e: Entry, p: ExamPrompt) => `${e.id}:${p.id}`;

/* ---------- standing ---------- */

export type EntryStatus = 'unseen' | 'in-progress' | 'needs-revision' | 'mastered';
export const STATUS_LABELS: Record<EntryStatus, string> = {
  unseen: 'Unseen',
  'in-progress': 'In progress',
  'needs-revision': 'Needs Revision',
  mastered: 'Mastered',
};

export interface Standing {
  graded: number;
  prompts: number;
  earned: number;
  total: number;
  missedCriteria: number;
  needsRevision: boolean;
  status: EntryStatus;
}

export function entryStanding(e: Entry, grades: GradeMap): Standing {
  let graded = 0, earned = 0, total = 0, missedCriteria = 0;
  for (const p of e.examPaper) {
    const g = grades[gradeKey(e, p)];
    if (!g) continue;
    graded++;
    earned += g.earned;
    total += g.total;
    missedCriteria += g.missed.length;
  }
  const prompts = e.examPaper.length;
  const status: EntryStatus =
    missedCriteria > 0 ? 'needs-revision' : graded === 0 ? 'unseen' : graded === prompts ? 'mastered' : 'in-progress';
  return { graded, prompts, earned, total, missedCriteria, needsRevision: missedCriteria > 0, status };
}

export interface Summary {
  entries: number;
  mastered: number;
  needsRevision: number;
  masteryPct: number;
  marksEarned: number;
  marksTotal: number;
  dayStreak: number;
  bestStreak: number;
}

export function summarise(entries: Entry[], data: ProgressData): Summary {
  let mastered = 0, needsRevision = 0, marksEarned = 0, marksTotal = 0;
  for (const e of entries) {
    const s = entryStanding(e, data.grades);
    if (s.status === 'mastered') mastered++;
    if (s.needsRevision) needsRevision++;
    marksEarned += s.earned;
    marksTotal += s.total;
  }
  return {
    entries: entries.length,
    mastered,
    needsRevision,
    masteryPct: entries.length ? Math.round((mastered / entries.length) * 100) : 0,
    marksEarned,
    marksTotal,
    dayStreak: dayStreak(data.activeDays),
    bestStreak: data.game.bestStreak,
  };
}

/* ---------- migration from the single-book prototype ---------- */

function migrateV2(): ProgressData | null {
  const old = load<Record<string, { hadithId: number; earned: number; total: number; missed: string[]; at: number }>>('grades-v2', {});
  const oldGame = load<{ bestStreak: number; perHadith: Record<string, GameRecord> }>('translate-v1', { bestStreak: 0, perHadith: {} });
  if (!Object.keys(old).length && !oldGame.bestStreak) return null;
  const grades: GradeMap = {};
  for (const [pid, g] of Object.entries(old)) {
    const entryId = `arbaun-${g.hadithId}`;
    grades[`${entryId}:${pid}`] = { entryId, kitabId: 'arbaun', earned: g.earned, total: g.total, missed: g.missed, at: g.at };
  }
  const perEntry: Record<string, GameRecord> = {};
  for (const [hid, r] of Object.entries(oldGame.perHadith)) perEntry[`arbaun-${hid}`] = r;
  return { grades, game: { bestStreak: oldGame.bestStreak, currentStreak: 0, perEntry }, activeDays: [], updatedAt: Date.now() };
}

/* ---------- provider ---------- */

export type SyncState = 'local' | 'syncing' | 'synced' | 'error';

interface ProgressValue {
  data: ProgressData;
  drafts: Record<string, string>;
  summary: Summary;
  sync: SyncState;
  grade: (e: Entry, p: ExamPrompt, earned: number, total: number, missed: string[]) => void;
  clearEntry: (e: Entry) => void;
  setDraft: (key: string, text: string) => void;
  setStreak: (current: number) => void;
  setMemorised: (termId: string, on: boolean) => void;
  finishPlay: (e: Entry, perfect: number, rounds: number) => void;
  resetAll: () => void;
}

const Ctx = createContext<ProgressValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const { status, user } = useAuth();
  const { entries } = useContent();
  const uid = user?.id ?? 'guest';
  const storeKey = `progress-v3:${uid}`;

  const init = (key: string): ProgressData =>
    load(key, null as ProgressData | null) ?? (key === 'progress-v3:guest' ? migrateV2() : null) ?? EMPTY;

  // Data is held together with the key it belongs to, so switching users can
  // never write one student's progress under another's key.
  const [slot, setSlot] = useState(() => ({ key: storeKey, data: init(storeKey) }));
  if (slot.key !== storeKey) setSlot({ key: storeKey, data: init(storeKey) });
  const data = slot.data;
  const setData = useCallback((fn: (d: ProgressData) => ProgressData) => setSlot((s) => ({ ...s, data: fn(s.data) })), []);

  const [drafts, setDrafts] = useState<Record<string, string>>(() => load('drafts-v3', {}));
  const [sync, setSync] = useState<SyncState>('local');
  const pulled = useRef<string | null>(null);

  useEffect(() => save(slot.key, slot.data), [slot]);
  useEffect(() => save('drafts-v3', drafts), [drafts]);

  const summary = useMemo(() => summarise(entries, data), [entries, data]);
  const live = !!supabase && status === 'signed-in' && !!user;

  // Pull once per sign-in; newest copy wins.
  useEffect(() => {
    if (!live || pulled.current === uid) return;
    pulled.current = uid;
    setSync('syncing');
    supabase!
      .from('user_progress')
      .select('data, updated_at')
      .eq('user_id', uid)
      .maybeSingle()
      .then(({ data: row, error }) => {
        if (error) return setSync('error');
        const server = row?.data as ProgressData | undefined;
        if (server && server.updatedAt > data.updatedAt) setData(() => server);
        setSync('synced');
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live, uid]);

  // Push (debounced) after every change.
  useEffect(() => {
    if (!live || pulled.current !== uid || !data.updatedAt) return;
    setSync('syncing');
    const t = setTimeout(async () => {
      const { error } = await supabase!.from('user_progress').upsert({
        user_id: uid,
        display_name: user!.name,
        data,
        mastered_count: summary.mastered,
        entries_total: summary.entries,
        mastery_pct: summary.masteryPct,
        marks_earned: summary.marksEarned,
        marks_total: summary.marksTotal,
        best_streak: summary.bestStreak,
        day_streak: summary.dayStreak,
        updated_at: new Date(data.updatedAt).toISOString(),
      });
      setSync(error ? 'error' : 'synced');
    }, 1200);
    return () => clearTimeout(t);
  }, [live, uid, data, summary, user]);

  const touch = (d: ProgressData): ProgressData => {
    const today = todayISO();
    const activeDays = d.activeDays.includes(today) ? d.activeDays : [...d.activeDays, today].slice(-120);
    return { ...d, activeDays, updatedAt: Date.now() };
  };

  const grade: ProgressValue['grade'] = useCallback((e: Entry, p: ExamPrompt, earned: number, total: number, missed: string[]) => {
    setData((d) =>
      touch({ ...d, grades: { ...d.grades, [gradeKey(e, p)]: { entryId: e.id, kitabId: e.kitabId, earned, total, missed, at: Date.now() } } }),
    );
  }, [setData]);

  const clearEntry = useCallback((e: Entry) => {
    setData((d) => {
      const grades = { ...d.grades };
      for (const p of e.examPaper) delete grades[gradeKey(e, p)];
      return { ...d, grades, updatedAt: Date.now() };
    });
  }, []);

  const setStreak = useCallback((current: number) => {
    setData((d) => touch({ ...d, game: { ...d.game, currentStreak: current, bestStreak: Math.max(d.game.bestStreak, current) } }));
  }, []);

  const setMemorised = useCallback((termId: string, on: boolean) => {
    setData((d) => {
      const memorised = { ...(d.memorised ?? {}) };
      if (on) memorised[termId] = true;
      else delete memorised[termId];
      return touch({ ...d, memorised });
    });
  }, [setData]);

  const finishPlay = useCallback((e: Entry, perfect: number, rounds: number) => {
    setData((d) => {
      const prev = d.game.perEntry[e.id] ?? { bestPerfect: 0, rounds, plays: 0 };
      return touch({
        ...d,
        game: { ...d.game, perEntry: { ...d.game.perEntry, [e.id]: { bestPerfect: Math.max(prev.bestPerfect, perfect), rounds, plays: prev.plays + 1 } } },
      });
    });
  }, []);

  const value: ProgressValue = {
    data,
    drafts,
    summary,
    sync: live ? sync : 'local',
    grade,
    clearEntry,
    setDraft: (key, text) => setDrafts((s) => ({ ...s, [key]: text })),
    setStreak,
    setMemorised,
    finishPlay,
    resetAll: () => {
      setData(() => ({ ...EMPTY, updatedAt: Date.now() }));
      setDrafts({});
    },
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useProgress(): ProgressValue {
  const v = useContext(Ctx);
  if (!v) throw new Error('useProgress outside ProgressProvider');
  return v;
}
