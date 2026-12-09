import { useState } from 'react';
import { splitKeyword } from '../lib/keywords';

interface Props {
  keywords: { keyword: string; count: number }[];
  selected: string[];
  onToggle: (k: string) => void;
  onClear: () => void;
  /** Heading shown above the pills, e.g. "Key terms · Uṣūl al-Fiqh". */
  title?: string;
  /** Keywords of the entry on screen, marked with a dot. */
  current?: string[];
  /** Start folded (only the heading row shows). */
  collapsible?: boolean;
}

export function KeywordPill({ keyword, on, mark, count, onClick }: { keyword: string; on: boolean; mark?: boolean; count?: number; onClick: () => void }) {
  const { label, arabic } = splitKeyword(keyword);
  return (
    <button type="button" className={'kw-pill' + (on ? ' on' : '') + (mark ? ' mark' : '')} aria-pressed={on} onClick={onClick}>
      <span>{label}</span>
      {arabic && <span className="arabic kw-ar" lang="ar">{arabic}</span>}
      {count !== undefined && count > 1 && <span className="kw-n">{count}</span>}
    </button>
  );
}

/** Non-interactive pill, for use inside another button. */
export function KeywordTag({ keyword }: { keyword: string }) {
  const { label, arabic } = splitKeyword(keyword);
  return (
    <span className="kw-pill on">
      <span>{label}</span>
      {arabic && <span className="arabic kw-ar" lang="ar">{arabic}</span>}
    </span>
  );
}

/**
 * Horizontally scrolling pill bar on phones; wraps on wider screens.
 * Tapping pills filters by them (any match); “All” clears.
 */
export default function KeywordBar({ keywords, selected, onToggle, onClear, title = 'Key terms', current, collapsible }: Props) {
  const [open, setOpen] = useState(!collapsible || selected.length > 0);
  const [more, setMore] = useState(false);
  if (!keywords.length) return null;
  // Selected terms first, then the ones on the entry being read, then the rest (stable within each group).
  const rank = (k: string) => (selected.includes(k) ? 0 : current?.includes(k) ? 1 : 2);
  const ordered = keywords.map((k, i) => ({ ...k, i })).sort((a, b) => rank(a.keyword) - rank(b.keyword) || a.i - b.i);
  // Long lists show the most-used terms first; selected and on-screen terms are always kept.
  const LIMIT = 12;
  const keep = Math.max(LIMIT, ordered.filter((k) => rank(k.keyword) < 2).length);
  const shown = more ? ordered : ordered.slice(0, keep);
  const hidden = ordered.length - shown.length;
  return (
    <section className={'kw-bar' + (open ? '' : ' folded')} aria-label={title}>
      <div className="kw-head">
        <span className="label">{title}</span>
        {selected.length > 0 && <span className="kw-active">{selected.length} selected</span>}
        {collapsible && (
          <button type="button" className="kw-fold" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            {open ? 'Hide' : `Show ${keywords.length}`}
          </button>
        )}
      </div>
      {open && (
        <div
          className="kw-row"
          role="group"
          // Scrolling the pills sideways must not count as a swipe to the next entry.
          onTouchStart={(e) => e.stopPropagation()}
          onTouchEnd={(e) => e.stopPropagation()}
        >
          <button type="button" className={'kw-pill kw-all' + (selected.length ? '' : ' on')} aria-pressed={!selected.length} onClick={onClear}>
            {selected.length ? 'Clear' : 'All'}
          </button>
          {shown.map(({ keyword, count }) => (
            <KeywordPill
              key={keyword}
              keyword={keyword}
              count={count}
              on={selected.includes(keyword)}
              mark={current?.includes(keyword)}
              onClick={() => onToggle(keyword)}
            />
          ))}
          {hidden > 0 && (
            <button type="button" className="kw-pill kw-more" onClick={() => setMore(true)}>
              +{hidden} more
            </button>
          )}
          {more && ordered.length > keep && (
            <button type="button" className="kw-pill kw-more" onClick={() => setMore(false)}>
              Fewer
            </button>
          )}
        </div>
      )}
    </section>
  );
}
