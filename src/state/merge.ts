import { SEED_ENTRIES } from '../data/seed';
import type { Entry, EntryContent } from '../data/schema';

export interface EntryRow {
  id: string;
  kitab_id: string;
  position: number;
  content: EntryContent & { hidden?: boolean };
  /** Set only by saves from the Admin Studio (null for rows inserted by seed.sql). */
  updated_by?: string | null;
}

export const entryFromRow = (r: EntryRow): Entry => ({ ...r.content, id: r.id, kitabId: r.kitab_id, position: r.position });

/*
  Bundled content stays live for signed-in users: a book entry shipped in src/data
  is shown from the code (so a new deploy updates it), unless an admin has edited
  that entry in the Admin Studio — then the Supabase copy wins. Entries that exist
  only in Supabase are shown as they are. Deleting a bundled entry stores a hidden
  marker, so it does not come back from the code.
*/
export function mergeWithBundled(rows: EntryRow[]): Entry[] {
  const byId = new Map(rows.map((r) => [r.id, r]));
  const bundledIds = new Set(SEED_ENTRIES.map((e) => e.id));
  const out: Entry[] = [];
  for (const e of SEED_ENTRIES) {
    const r = byId.get(e.id);
    if (r && r.updated_by) {
      if (!r.content.hidden) out.push(entryFromRow(r));
    } else {
      out.push(e);
    }
  }
  for (const r of rows) if (!bundledIds.has(r.id) && !r.content.hidden) out.push(entryFromRow(r));
  return out;
}
