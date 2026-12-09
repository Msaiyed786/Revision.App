import { useEffect, useRef, useState } from 'react';
import { AuthProvider, useAuth } from './state/auth';
import { ContentProvider, useContent } from './state/content';
import { ProgressProvider } from './state/progress';
import { load, save } from './lib/storage';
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
import ExamPrep from './components/prep/ExamPrep';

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

const VIEWS: View[] = ['library', 'leaderboard', 'study', 'exam', 'paper', 'translate', 'admin'];
const viewFromHash = (): View | null => {
  const v = location.hash.slice(1) as View;
  return VIEWS.includes(v) ? v : null;
};
const KITAB_VIEWS: View[] = ['study', 'paper', 'translate'];

function Shell() {
  const { isAdmin, signOut } = useAuth();
  const { kitabs, entriesFor, kitabById } = useContent();

  const [view, setView] = useState<View>(() => viewFromHash() ?? 'library');
  const [kitabId, setKitabId] = useState<string>(() => load('kitab', 'arbaun'));
  const [positions, setPositions] = useState<Record<string, number>>(() => load('entryIdx', {}));
  const [dir, setDir] = useState<'next' | 'prev' | 'none'>('none');
  const [indexOpen, setIndexOpen] = useState(false);
  const [acctOpen, setAcctOpen] = useState(false);
  // Bumped when the Exam Prep tab is tapped while already open → back to its hub.
  const [prepHome, setPrepHome] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const kitab = kitabById(kitabId) ?? kitabs[0];
  const entries = kitab ? entriesFor(kitab.id) : [];
  const index = Math.max(0, Math.min(positions[kitab?.id ?? ''] ?? 0, entries.length - 1));
  const entry = entries[index] ?? null;
  const safeView: View = view === 'admin' && !isAdmin ? 'library' : view;

  useEffect(() => window.scrollTo({ top: 0 }), []);
  useEffect(() => save('kitab', kitabId), [kitabId]);
  useEffect(() => save('entryIdx', positions), [positions]);
  useEffect(() => {
    const onHash = () => {
      const v = viewFromHash();
      if (v) setView(v);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const go = (v: View) => {
    if (v === 'exam' && view === 'exam') setPrepHome((n) => n + 1);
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
          <Library onOpenKitab={openKitab} onLeaderboard={() => go('leaderboard')} onAccount={() => setAcctOpen(true)} onSignIn={signOut} />
        )}
        {safeView === 'leaderboard' && <Leaderboard onBack={() => go('library')} />}
        {safeView === 'admin' && <AdminStudio initialKitabId={kitab?.id} />}
        {safeView === 'exam' && (
          <ExamPrep
            home={prepHome}
            onOpenPapers={(id) => {
              setKitabId(id);
              go('paper');
            }}
          />
        )}
        {inKitab && !entry && (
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
        {inKitab && entry && safeView === 'study' && <StudyView entry={entry} kitab={kitab} />}
        {inKitab && entry && safeView === 'paper' && <ExamPaper entry={entry} kitab={kitab} entries={entries} index={index} onPick={pick} />}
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
          onPick={pick}
          onClose={() => setIndexOpen(false)}
          onLibrary={() => {
            setIndexOpen(false);
            go('library');
          }}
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
