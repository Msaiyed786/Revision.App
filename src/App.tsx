import { useEffect, useMemo, useRef, useState } from 'react';
import { AuthProvider, useAuth } from './state/auth';
import { ContentProvider, useContent } from './state/content';
import { ProgressProvider } from './state/progress';
import { load, save } from './lib/storage';
import { collectKeywords, matchesKeywords } from './lib/keywords';
import type { Entry } from './data/schema';
import AuthScreen from './components/AuthScreen';
import Library from './components/Library';
import Leaderboard from './components/Leaderboard';
import AccountSheet from './components/AccountSheet';
import TopBar from './components/TopBar';
import EntrySheet from './components/EntrySheet';
import BottomNav, { type View } from './components/BottomNav';
import StudyView from './components/StudyView';
import ExamPaper from './components/ExamPaper';
import TranslateGame from './components/TranslateGame';
import AdminStudio from './components/admin/AdminStudio';
import KeyTerms from './components/KeyTerms';

export default function App() {
  return (
    <AuthProvider>
      <ContentProvider>
        <ProgressProvider>
          <Gate />
        </ProgressProvider>
      </ContentProvider>
    </AuthProvider>
  );
}

function Gate() {
  const { status } = useAuth();
  if (status === 'loading') return <div className="splash"><span className="arabic" lang="ar">مُرَاجَعَة</span></div>;
  if (status === 'signed-out') return <AuthScreen />;
  return <Shell />;
}

const VIEWS: View[] = ['library', 'leaderboard', 'study', 'exam', 'translate', 'admin', 'keyterms'];
const viewFromHash = (): View | null => {
  const v = location.hash.slice(1) as View;
  return VIEWS.includes(v) ? v : null;
};
const KITAB_VIEWS: View[] = ['study', 'exam', 'translate'];

function Shell() {
  const { isAdmin, signOut } = useAuth();
  const { kitabs, entriesFor, kitabById } = useContent();

  const [view, setView] = useState<View>(() => viewFromHash() ?? 'library');
  const [kitabId, setKitabId] = useState<string>(() => load('kitab', 'arbaun'));
  const [positions, setPositions] = useState<Record<string, number>>(() => load('entryIdx', {}));
  const [dir, setDir] = useState<'next' | 'prev' | 'none'>('none');
  const [indexOpen, setIndexOpen] = useState(false);
  const [acctOpen, setAcctOpen] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);

  // Keyword filter per kitab: Study, Exam Prep, Translate and the index all walk the filtered list.
  const [kwFilter, setKwFilter] = useState<Record<string, string[]>>(() => load('kwFilter', {}));

  const kitab = kitabById(kitabId) ?? kitabs[0];
  const allEntries = useMemo(() => (kitab ? entriesFor(kitab.id) : []), [kitab, entriesFor]);
  const kitabKeywords = useMemo(() => collectKeywords(allEntries), [allEntries]);
  const selected = useMemo(
    () => (kwFilter[kitab?.id ?? ''] ?? []).filter((k) => kitabKeywords.some((x) => x.keyword === k)),
    [kwFilter, kitab, kitabKeywords],
  );
  const entries = useMemo(() => allEntries.filter((e) => matchesKeywords(e, selected)), [allEntries, selected]);
  const index = Math.max(0, Math.min(positions[kitab?.id ?? ''] ?? 0, entries.length - 1));
  const entry = entries[index] ?? null;
  const safeView: View = view === 'admin' && !isAdmin ? 'library' : view;

  useEffect(() => window.scrollTo({ top: 0 }), []);
  useEffect(() => save('kitab', kitabId), [kitabId]);
  useEffect(() => save('entryIdx', positions), [positions]);
  useEffect(() => save('kwFilter', kwFilter), [kwFilter]);
  useEffect(() => {
    const onHash = () => {
      const v = viewFromHash();
      if (v) setView(v);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const go = (v: View) => {
    setDir('none');
    setView(v);
    try {
      history.replaceState(null, '', '#' + v);
    } catch {
      /* sandboxed frame */
    }
    window.scrollTo({ top: 0 });
  };
  const openKitab = (id: string) => {
    setKitabId(id);
    setIndexOpen(false);
    go('study');
  };
  /** Sets a kitab's keyword filter, keeping `keepId` (or the current entry) on screen if it still matches. */
  const applyFilter = (id: string, next: string[], keepId?: string) => {
    const list = entriesFor(id).filter((e: Entry) => matchesKeywords(e, next));
    const stay = keepId ?? (id === kitab?.id ? entry?.id : undefined);
    const at = Math.max(0, list.findIndex((e) => e.id === stay));
    setDir('none');
    setKwFilter((f) => ({ ...f, [id]: next }));
    setPositions((p) => ({ ...p, [id]: at }));
  };
  const toggleKeyword = (k: string) => {
    if (!kitab) return;
    applyFilter(kitab.id, selected.includes(k) ? selected.filter((x) => x !== k) : [...selected, k]);
  };
  const clearKeywords = () => kitab && applyFilter(kitab.id, []);
  const openTerms = (id: string) => {
    setKitabId(id);
    setIndexOpen(false);
    go('keyterms');
  };
  /** Open one entry from the Key terms page; clears that book's keyword filter so the entry is always reachable. */
  const openEntry = (id: string, entryId: string) => {
    applyFilter(id, [], entryId);
    setKitabId(id);
    setIndexOpen(false);
    go('study');
  };

  const pick = (i: number) => {
    if (!kitab) return;
    const clamped = Math.max(0, Math.min(entries.length - 1, i));
    setIndexOpen(false);
    if (clamped === index) return;
    setDir(clamped > index ? 'next' : 'prev');
    setPositions((p) => ({ ...p, [kitab.id]: clamped }));
    window.scrollTo({ top: 0 });
  };

  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (safeView !== 'study' || !touch.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touch.current.x;
    const dy = t.clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 2) pick(index + (dx < 0 ? 1 : -1));
  };

  const inKitab = KITAB_VIEWS.includes(safeView) && !!kitab;

  return (
    <div className="shell">
      {inKitab && (
        <TopBar
          kitab={kitab}
          entry={entry}
          index={index}
          count={entries.length}
          onPrev={() => pick(index - 1)}
          onNext={() => pick(index + 1)}
          onOpen={() => setIndexOpen(true)}
        />
      )}
      <main
        className={'main slide-' + dir + (inKitab ? '' : ' no-top')}
        key={safeView + ':' + (inKitab ? kitab.id + ':' + (entry?.id ?? 'none') : '')}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {safeView === 'library' && (
          <Library onOpenKitab={openKitab} onOpenTerms={openTerms} onLeaderboard={() => go('leaderboard')} onAccount={() => setAcctOpen(true)} onSignIn={signOut} />
        )}
        {safeView === 'leaderboard' && <Leaderboard onBack={() => go('library')} />}
        {safeView === 'admin' && <AdminStudio initialKitabId={kitab?.id} />}
        {safeView === 'keyterms' && kitab && (
          <KeyTerms kitab={kitab} onPickKitab={setKitabId} onBack={() => go('library')} onOpenEntry={openEntry} />
        )}
        {inKitab && !entry && selected.length > 0 && (
          <div className="card empty kitab-empty">
            <p className="empty-title">No {kitab.entryLabel.toLowerCase()}s match these key terms</p>
            <button className="btn btn-primary" onClick={clearKeywords}>Clear filter</button>
          </div>
        )}
        {inKitab && !entry && !selected.length && (
          <div className="card empty kitab-empty">
            <p className="arabic kitab-empty-ar" lang="ar">{kitab.titleArabic}</p>
            <p className="empty-title">No notes for {kitab.title} yet</p>
            <p className="small muted">
              {kitab.pages} · {kitab.syllabus}. Entries appear here as soon as they are published.
            </p>
            <div className="row-btns">
              <button className="btn" onClick={() => go('library')}>All books</button>
              {isAdmin && <button className="btn btn-primary" onClick={() => go('admin')}>Add entries</button>}
            </div>
          </div>
        )}
        {inKitab && entry && safeView === 'study' && (
          <StudyView
            entry={entry}
            kitab={kitab}
            keywords={kitabKeywords}
            selected={selected}
            onToggleKeyword={toggleKeyword}
            onClearKeywords={clearKeywords}
            filteredCount={selected.length ? entries.length : undefined}
            totalCount={allEntries.length}
          />
        )}
        {inKitab && entry && safeView === 'exam' && <ExamPaper entry={entry} kitab={kitab} entries={entries} index={index} onPick={pick} />}
        {inKitab && entry && safeView === 'translate' && (
          <TranslateGame entry={entry} kitab={kitab} count={entries.length} index={index} onPick={pick} />
        )}
      </main>
      <BottomNav view={safeView} onChange={go} showAdmin={isAdmin} />
      {kitab && (
        <EntrySheet
          open={indexOpen}
          kitab={kitab}
          entries={entries}
          current={index}
          keywords={kitabKeywords}
          selected={selected}
          onToggleKeyword={toggleKeyword}
          onClearKeywords={clearKeywords}
          onPick={pick}
          onClose={() => setIndexOpen(false)}
          onLibrary={() => {
            setIndexOpen(false);
            go('library');
          }}
          onTerms={() => openTerms(kitab.id)}
        />
      )}
      <AccountSheet
        open={acctOpen}
        onClose={() => setAcctOpen(false)}
        onLeaderboard={() => {
          setAcctOpen(false);
          go('leaderboard');
        }}
      />
    </div>
  );
}
