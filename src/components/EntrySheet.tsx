import { Fragment, useEffect, useMemo, useState } from 'react';
import type { Entry, Kitab } from '../data/schema';
import { entryStanding, STATUS_LABELS, useProgress } from '../state/progress';
import Segmented from './Segmented';
import Text from './Text';

interface Props {
  open: boolean;
  kitab: Kitab;
  entries: Entry[];
  current: number;
  onPick: (i: number) => void;
  onClose: () => void;
  onLibrary: () => void;
}

type Filter = 'all' | 'revision';

/** Index of the current kitab: status badges, Needs Revision filter, subtle reset. */
export default function EntrySheet({ open, kitab, entries, current, onPick, onClose, onLibrary }: Props) {
  const { data, resetAll } = useProgress();
  const [filter, setFilter] = useState<Filter>('all');
  const [confirm, setConfirm] = useState(false);
  const [resetDone, setResetDone] = useState(false);

  useEffect(() => {
    if (!open) {
      setConfirm(false);
      setResetDone(false);
      return;
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  const rows = useMemo(() => entries.map((e, i) => ({ e, i, s: entryStanding(e, data.grades) })), [entries, data.grades]);
  const counts = useMemo(() => {
    const c = { unseen: 0, 'in-progress': 0, 'needs-revision': 0, mastered: 0 };
    rows.forEach((r) => c[r.s.status]++);
    return c;
  }, [rows]);
  const shown = filter === 'all' ? rows : rows.filter((r) => r.s.needsRevision);
  const tab = open ? 0 : -1;

  return (
    <div className={'sheet-wrap' + (open ? ' open' : '')} aria-hidden={!open}>
      <div className="sheet-scrim" onClick={onClose} />
      <div className="sheet" role="dialog" aria-modal="true" aria-label={`${kitab.title} index`}>
        <div className="sheet-grip" />
        <div className="sheet-head">
          <div>
            <h2>Index</h2>
            <p className="small muted"><Text>{kitab.title}</Text> · {kitab.pages}</p>
          </div>
          <button className="chip" onClick={onLibrary} tabIndex={tab}>All books</button>
        </div>

        <p className="tally small">
          <span><b className="dot dot-emerald" />{counts.mastered} mastered</span>
          <span><b className="dot dot-gold" />{counts['needs-revision']} need revision</span>
          <span><b className="dot dot-grey" />{counts.unseen} unseen</span>
        </p>

        <div className="sheet-filter">
          <Segmented<Filter>
            label="Filter"
            value={filter}
            onChange={setFilter}
            options={[
              { value: 'all', label: 'All', tone: 'emerald' },
              { value: 'revision', label: 'Needs Revision', tone: 'gold', badge: counts['needs-revision'] ? String(counts['needs-revision']) : undefined },
            ]}
          />
        </div>

        {(() => {
          const secs = [...new Set(shown.map((r) => r.e.section).filter(Boolean))] as string[];
          return secs.length > 1 ? (
            <div className="toc-jump" role="navigation" aria-label="Jump to category">
              {secs.map((sec) => (
                <button
                  key={sec}
                  className="chip"
                  tabIndex={tab}
                  onClick={() => document.getElementById('toc-sec-' + sec)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                >
                  {sec}
                </button>
              ))}
            </div>
          ) : null;
        })()}

        <ol className="toc" key={filter}>
          {shown.length === 0 && (
            <li className="toc-empty">
              <p className="empty-title">{filter === 'all' ? 'No entries yet' : 'Nothing to revise'}</p>
              <p className="small muted">
                {filter === 'all'
                  ? 'Notes for this book will appear here once they are published.'
                  : 'Anything where you miss marking points in Exam Prep appears here.'}
              </p>
            </li>
          )}
          {shown.map(({ e, i, s }, k) => {
            const g = data.game.perEntry[e.id];
            const head = e.section && e.section !== shown[k - 1]?.e.section ? e.section : null;
            return (
              <Fragment key={e.id}>
              {head && (
                <li className="toc-section" id={'toc-sec-' + head}>
                  <span>{head}</span>
                  <span className="toc-section-n">{shown.filter((r) => r.e.section === head).length}</span>
                </li>
              )}
              <li>
                <button className={'toc-row' + (i === current ? ' current' : '')} onClick={() => onPick(i)} tabIndex={tab}>
                  <span className="toc-num">{e.position}</span>
                  <span className="toc-text">
                    <span className="toc-title"><Text>{e.title || 'Untitled'}</Text></span>
                    <span className="toc-topic">
                      {s.graded ? `Paper ${s.earned}/${s.total}` : <Text>{[e.pageRef, e.topic].filter(Boolean).join(' · ')}</Text>}
                      {g ? ` · Translate ${g.bestPerfect}/${g.rounds}` : ''}
                    </span>
                  </span>
                  <span className={'status status-' + s.status}>{STATUS_LABELS[s.status]}</span>
                </button>
              </li>
              </Fragment>
            );
          })}
        </ol>

        <div className="sheet-foot">
          {resetDone ? (
            <p className="small muted">Progress cleared.</p>
          ) : !confirm ? (
            <button className="link-btn subtle" onClick={() => setConfirm(true)} tabIndex={tab}>
              Reset progress
            </button>
          ) : (
            <div className="confirm">
              <span>Clear all self-grades, drafts, Needs Revision flags and Translate Game streaks across every book?</span>
              <button className="btn" onClick={() => setConfirm(false)}>Cancel</button>
              <button
                className="btn btn-danger"
                onClick={() => {
                  resetAll();
                  setConfirm(false);
                  setResetDone(true);
                }}
              >
                Reset
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
