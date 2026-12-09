/** `exam` is the Exam Prep hub; `paper` is one section’s exam paper, reached from it. */
export type View = 'library' | 'study' | 'exam' | 'paper' | 'translate' | 'admin' | 'leaderboard';

const ICONS: Record<string, JSX.Element> = {
  library: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 4.5h3v15H5zM10 4.5h3v15h-3z" />
      <path d="M15.2 5.3l2.9-.8 3.6 14.5-2.9.8z" />
    </svg>
  ),
  study: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5z" />
      <path d="M12 6.5v13" />
    </svg>
  ),
  exam: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6.5 3.5h8l3 3v14h-11z" />
      <path d="M14.5 3.5v3h3M9 11h6M9 14.5h6M9 18h3.5" />
    </svg>
  ),
  translate: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3.5" y="5" width="8" height="6" rx="1.5" />
      <rect x="12.5" y="13" width="8" height="6" rx="1.5" />
      <path d="M15.5 5.5h2.5a1.5 1.5 0 0 1 1.5 1.5v3M17.5 8.5l2 2 2-2M8.5 18.5H6A1.5 1.5 0 0 1 4.5 17v-3M6.5 15.5l-2-2-2 2" />
    </svg>
  ),
  admin: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 20l4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10z" />
      <path d="M13.5 7.5l3 3M4 20h16" />
    </svg>
  ),
};

const LABELS: Record<string, string> = {
  library: 'Library',
  study: 'Study',
  exam: 'Exam Prep',
  translate: 'Translate',
  admin: 'Admin',
};

export default function BottomNav({ view, onChange, showAdmin }: { view: View; onChange: (v: View) => void; showAdmin: boolean }) {
  const items: View[] = showAdmin ? ['library', 'study', 'exam', 'translate', 'admin'] : ['library', 'study', 'exam', 'translate'];
  const active = view === 'leaderboard' ? 'library' : view === 'paper' ? 'exam' : view;
  const idx = Math.max(0, items.indexOf(active));
  return (
    <nav className="bottomnav" aria-label="Main" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))`, ['--n' as string]: items.length }}>
      <span className="nav-pill" style={{ transform: `translateX(${idx * 100}%)` }} aria-hidden="true" />
      {items.map((v) => (
        <button
          key={v}
          className={'nav-btn' + (active === v ? ' active' : '')}
          aria-current={active === v ? 'page' : undefined}
          onClick={() => onChange(v)}
        >
          {ICONS[v]}
          <span>{LABELS[v]}</span>
        </button>
      ))}
    </nav>
  );
}
