import { useEffect, useState } from 'react';
import { EMPTY_ENTRY_CONTENT, type Entry, type Kitab } from '../../data/schema';
import { INITIAL_ADMIN_EMAIL } from '../../config';
import { supabase } from '../../lib/supabase';
import { load, save } from '../../lib/storage';
import { useAuth } from '../../state/auth';
import { newId, useContent } from '../../state/content';
import Segmented from '../Segmented';
import Text from '../Text';
import EntryEditor from './EntryEditor';
import { Field, TextInput } from './fields';

type Tab = 'content' | 'books' | 'team';

export default function AdminStudio({ initialKitabId }: { initialKitabId?: string }) {
  const { role, user, status } = useAuth();
  const { kitabs, entriesFor, saveEntry, deleteEntry, source, error } = useContent();
  const [tab, setTab] = useState<Tab>('content');
  const [kitabId, setKitabId] = useState(initialKitabId ?? kitabs[0]?.id);
  const [editing, setEditing] = useState<{ entry: Entry; isNew: boolean } | null>(null);
  const live = source === 'supabase';
  const kitab = kitabs.find((k) => k.id === kitabId) ?? kitabs[0];
  const list = kitab ? entriesFor(kitab.id) : [];

  if (editing && kitab) {
    return (
      <EntryEditor
        key={editing.entry.id}
        kitab={kitab}
        initial={editing.entry}
        isNew={editing.isNew}
        live={live}
        onClose={() => {
          setEditing(null);
          window.scrollTo({ top: 0 });
        }}
        onSave={async (e) => {
          const saved = await saveEntry(e);
          if (saved) setEditing({ entry: saved, isNew: false });
          return !!saved;
        }}
        onDelete={() => deleteEntry(editing.entry.id)}
      />
    );
  }

  const newEntry = () => {
    if (!kitab) return;
    const position = list.reduce((m, e) => Math.max(m, e.position), 0) + 1;
    const base: Entry = { ...structuredClone(EMPTY_ENTRY_CONTENT), id: newId(), kitabId: kitab.id, position };
    if (kitab.tabStyle === 'rules') base.rules = { coreRule: [], examples: [], definitions: [] };
    setEditing({ entry: base, isNew: true });
  };

  return (
    <div className="studio">
      <header className="lib-head">
        <div>
          <p className="paper-kicker">
            <span className="badge-gold">{role ?? 'admin'}</span> {user?.email || (status === 'demo' ? 'Demo mode' : '')}
          </p>
          <h1 className="lib-title">Admin Studio</h1>
          <p className="lib-hello">{live ? 'Changes publish live to every student.' : 'Demo: changes are saved on this device only.'}</p>
        </div>
      </header>
      {error && <p className="note note-red">{error}</p>}

      <Segmented<Tab>
        label="Studio section"
        value={tab}
        onChange={setTab}
        options={[
          { value: 'content', label: 'Content', tone: 'emerald' },
          { value: 'books', label: 'Books', tone: 'gold' },
          { value: 'team', label: 'Team', tone: 'ink' },
        ]}
      />

      {tab === 'content' && kitab && (
        <section className="studio-pane" key="content">
          <Field label="Book">
            <select value={kitab.id} onChange={(e) => setKitabId(e.target.value)}>
              {kitabs.map((k) => (
                <option key={k.id} value={k.id}>
                  {k.title} ({entriesFor(k.id).length})
                </option>
              ))}
            </select>
          </Field>
          <p className="small muted">
            {kitab.pages} · <Text>{kitab.syllabus}</Text> · {kitab.tabStyle === 'madhhab' ? 'Ḥanafī / Shāfiʿī / Other tabs' : 'Core rule / Examples / Definitions tabs'}
          </p>
          <button className="btn btn-primary btn-block" onClick={newEntry}>
            New {kitab.entryLabel.toLowerCase()}
          </button>
          <ul className="stand-list studio-list">
            {list.length === 0 && <li className="small muted studio-empty">No entries in this book yet.</li>}
            {list.map((e) => (
              <li key={e.id}>
                <button className="stand-row" onClick={() => setEditing({ entry: e, isNew: false })}>
                  <span className="toc-num">{e.position}</span>
                  <span className="stand-main">
                    <span className="stand-title"><Text>{e.title || 'Untitled'}</Text></span>
                    <span className="small muted">
                      {[e.pageRef, `${e.examPaper.length} exam Q`, `${e.translationRounds.length} rounds`].filter(Boolean).join(' · ')}
                    </span>
                  </span>
                  <svg className="row-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {tab === 'books' && <BooksPane key="books" />}
      {tab === 'team' && <TeamPane key="team" canManage={status === 'demo' || role === 'admin' || (!!INITIAL_ADMIN_EMAIL && user?.email === INITIAL_ADMIN_EMAIL)} />}
    </div>
  );
}

/* ---------------- Books: exam dates & syllabus ---------------- */

function BooksPane() {
  const { kitabs, saveKitab } = useContent();
  const [openId, setOpenId] = useState<string | null>(null);
  return (
    <section className="studio-pane">
      <p className="small muted">Edit exam dates, page ranges and syllabus text shown in the Library.</p>
      {kitabs.map((k) => (
        <BookCard key={k.id} kitab={k} open={openId === k.id} onToggle={() => setOpenId(openId === k.id ? null : k.id)} onSave={saveKitab} />
      ))}
    </section>
  );
}

function BookCard({ kitab, open, onToggle, onSave }: { kitab: Kitab; open: boolean; onToggle: () => void; onSave: (k: Kitab) => Promise<boolean> }) {
  const [k, setK] = useState(kitab);
  const [msg, setMsg] = useState<string | null>(null);
  useEffect(() => setK(kitab), [kitab]);
  const set = (patch: Partial<Kitab>) => {
    setK((x) => ({ ...x, ...patch }));
    setMsg(null);
  };
  return (
    <div className={'icard book-card' + (open ? ' open' : '')}>
      <button className="book-head" onClick={onToggle} aria-expanded={open}>
        <span>
          <span className="icard-title"><Text>{kitab.title}</Text></span>
          <span className="small muted"> · {kitab.examDate}</span>
        </span>
        <span className="arabic" lang="ar">{kitab.titleArabic}</span>
      </button>
      {open && (
        <div className="book-body">
          <div className="two-col">
            <TextInput label="Exam date" type="date" value={k.examDate} onChange={(v) => set({ examDate: v })} />
            <TextInput label="Entry label" value={k.entryLabel} onChange={(v) => set({ entryLabel: v })} />
          </div>
          <TextInput label="Pages" value={k.pages} onChange={(v) => set({ pages: v })} />
          <TextInput label="Syllabus range" value={k.syllabus} onChange={(v) => set({ syllabus: v })} />
          <TextInput label="Exam format" hint="Comma-separated, e.g. Oral, Combined" value={k.examFormat.join(', ')} onChange={(v) => set({ examFormat: v.split(',').map((s) => s.trim()).filter(Boolean) })} />
          <div className="two-col">
            <TextInput label="Title" value={k.title} onChange={(v) => set({ title: v })} />
            <TextInput label="Arabic title" arabic value={k.titleArabic} onChange={(v) => set({ titleArabic: v })} />
          </div>
          <div className="publish-bar inline">
            <span className="publish-state small">{msg}</span>
            <button className="btn btn-primary" onClick={async () => setMsg((await onSave(k)) ? 'Saved' : 'Could not save')}>
              Save book
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------- Team: admin & teacher emails ---------------- */

interface AdminRow {
  email: string;
  role: 'admin' | 'teacher';
}

function TeamPane({ canManage }: { canManage: boolean }) {
  const { status, user } = useAuth();
  const live = !!supabase && status === 'signed-in';
  const [rows, setRows] = useState<AdminRow[]>(() => (live ? [] : load('demo-admins', [] as AdminRow[])));
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<AdminRow['role']>('teacher');
  const [err, setErr] = useState<string | null>(null);

  const refresh = async () => {
    if (!live) return;
    const { data, error } = await supabase!.from('admins').select('email, role').order('email');
    if (error) setErr(error.message);
    else setRows(data as AdminRow[]);
  };
  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live]);
  useEffect(() => {
    if (!live) save('demo-admins', rows);
  }, [live, rows]);

  const add = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) return setErr('Enter a valid email.');
    setErr(null);
    if (live) {
      const { error } = await supabase!.from('admins').upsert({ email: e, role });
      if (error) return setErr(error.message);
      await refresh();
    } else setRows((r) => [...r.filter((x) => x.email !== e), { email: e, role }]);
    setEmail('');
  };
  const remove = async (e: string) => {
    if (live) {
      const { error } = await supabase!.from('admins').delete().eq('email', e);
      if (error) return setErr(error.message);
      await refresh();
    } else setRows((r) => r.filter((x) => x.email !== e));
  };

  return (
    <section className="studio-pane">
      <p className="small muted">
        Admins manage content and this list. Teachers manage content only. The email in <code>VITE_INITIAL_ADMIN_EMAIL</code>
        {INITIAL_ADMIN_EMAIL ? ` (${INITIAL_ADMIN_EMAIL})` : ''} must also be in this list for database writes to work.
      </p>
      <ul className="team">
        {INITIAL_ADMIN_EMAIL && !rows.some((r) => r.email === INITIAL_ADMIN_EMAIL) && (
          <li className="team-row">
            <span>{INITIAL_ADMIN_EMAIL}</span>
            <span className="tag tag-gold">.env admin</span>
          </li>
        )}
        {rows.map((r) => (
          <li key={r.email} className="team-row">
            <span>
              {r.email}
              {r.email === user?.email && <span className="muted"> (you)</span>}
            </span>
            <span className={'tag ' + (r.role === 'admin' ? 'tag-emerald' : '')}>{r.role}</span>
            {canManage && r.email !== user?.email && (
              <button className="crit-x" aria-label={`Remove ${r.email}`} onClick={() => remove(r.email)}>×</button>
            )}
          </li>
        ))}
        {rows.length === 0 && !INITIAL_ADMIN_EMAIL && <li className="small muted">No admins or teachers added yet.</li>}
      </ul>
      {canManage ? (
        <form className="team-add" onSubmit={add}>
          <input type="email" placeholder="teacher@example.com" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Email" />
          <select value={role} onChange={(e) => setRole(e.target.value as AdminRow['role'])} aria-label="Role">
            <option value="teacher">Teacher</option>
            <option value="admin">Admin</option>
          </select>
          <button className="btn btn-primary" type="submit">Add</button>
        </form>
      ) : (
        <p className="small muted">Only admins can change this list.</p>
      )}
      {err && <p className="note note-red">{err}</p>}
    </section>
  );
}
