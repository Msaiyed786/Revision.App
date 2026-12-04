import type { Entry, Kitab } from '../data/schema';
import Text from './Text';

interface Props {
  kitab: Kitab;
  entry: Entry | null;
  index: number;
  count: number;
  onPrev: () => void;
  onNext: () => void;
  onOpen: () => void;
}

/** Kitab-level header: book name + entry switcher pill with prev / next. */
export default function TopBar({ kitab, entry, index, count, onPrev, onNext, onOpen }: Props) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <button className="icon-btn" onClick={onPrev} disabled={!entry || index === 0} aria-label="Previous">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <button className="switcher" onClick={onOpen} aria-haspopup="dialog">
          <span className="switcher-collection" lang="ar" dir="rtl">{kitab.titleArabic}</span>
          <span className="switcher-current" key={entry?.id ?? kitab.id}>
            {entry ? (
              <>
                <span className="num">{entry.position}</span>
                <span className="switcher-title"><Text>{entry.title || 'Untitled'}</Text></span>
              </>
            ) : (
              <span className="switcher-title"><Text>{kitab.title}</Text></span>
            )}
            <svg className="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
          </span>
        </button>
        <button className="icon-btn" onClick={onNext} disabled={!entry || index >= count - 1} aria-label="Next">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
    </header>
  );
}
