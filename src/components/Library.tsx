import { useEffect, useMemo, useState } from 'react';
import type { Kitab, Subject } from '../data/schema';
import { CLASS_NAME, HAS_SUPABASE } from '../config';
import { countdownLabel, daysUntil, shortDate } from '../lib/dates';
import { useAuth } from '../state/auth';
import { useContent } from '../state/content';
import { entryStanding, useProgress } from '../state/progress';
import Text from './Text';
import KeywordBar, { KeywordTag } from './KeywordBar';
import { collectKeywords, matchesKeywords } from '../lib/keywords';
import { load, save } from '../lib/storage';

interface Props {
  onOpenKitab: (id: string) => void;
  /** Open one entry, carrying the selected key terms into that kitab's filter. */
  onOpenEntry: (kitabId: string, entryId: string, keywords: string[]) => void;
  onLeaderboard: () => void;
  onAccount: () => void;
  onSignIn: () => void;
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join('');
}

export default function Library({ onOpenKitab, onOpenEntry, onLeaderboard, onAccount, onSignIn }: Props) {
  const { user, status } = useAuth();
  const { kitabs, entries, entriesFor, source, error } = useContent();
  const { data, summary, sync } = useProgress();

  // Subject tabs: All + every subject that has a book, in book order.
  const subjects = useMemo(() => [...new Set(kitabs.map((k) => k.subject))], [kitabs]);
  const [subject, setSubject] = useState<Subject | 'all'>(() => load('libSubject', 'all'));
  const activeSubject = subject !== 'all' && subjects.includes(subject) ? subject : 'all';
  const [picked, setPicked] = useState<string[]>(() => load('libKeywords', []));
  useEffect(() => save('libSubject', activeSubject), [activeSubject]);
  useEffect(() => save('libKeywords', picked), [picked]);

  const shownKitabs = useMemo(
    () => (activeSubject === 'all' ? kitabs : kitabs.filter((k) => k.subject === activeSubject)),
    [kitabs, activeSubject],
  );
  const scopeEntries = useMemo(() => {
    const ids = new Set(shownKitabs.map((k) => k.id));
    return entries.filter((e) => ids.has(e.kitabId));
  }, [entries, shownKitabs]);
  const keywords = useMemo(() => collectKeywords(scopeEntries), [scopeEntries]);
  // Only keywords that exist in the current subject count as selected.
  const selected = useMemo(() => picked.filter((k) => keywords.some((x) => x.keyword === k)), [picked, keywords]);
  const matches = useMemo(() => (selected.length ? scopeEntries.filter((e) => matchesKeywords(e, selected)) : []), [scopeEntries, selected]);
  const toggle = (k: string) => setPicked(selected.includes(k) ? selected.filter((x) => x !== k) : [...selected, k]);
  const pickSubject = (s: Subject | 'all') => {
    setSubject(s);
    setPicked([]);
  };

  // Group by exam date → timetable (only books in the chosen subject; with key terms picked, only books that match).
  const days = useMemo(() => {
    const map = new Map<string, Kitab[]>();
    const withMatches = new Set(matches.map((e) => e.kitabId));
    const list = selected.length ? shownKitabs.filter((k) => withMatches.has(k.id)) : shownKitabs;
    for (const k of [...list].sort((a, b) => a.examDate.localeCompare(b.examDate) || a.position - b.position)) {
      map.set(k.examDate, [...(map.get(k.examDate) ?? []), k]);
    }
    return [...map.entries()];
  }, [shownKitabs, matches, selected.length]);

  const next = useMemo(() => {
    const map = new Map<string, Kitab[]>();
    for (const k of kitabs) map.set(k.examDate, [...(map.get(k.examDate) ?? []), k]);
    return [...map.entries()].sort(([a], [b]) => a.localeCompare(b)).find(([d]) => daysUntil(d) >= 0);
  }, [kitabs]);
  const firstName = (user?.name ?? 'Student').split(' ')[0];

  return (
    <div className="library">
      <header className="lib-head">
        <div>
          <p className="paper-kicker">{CLASS_NAME}</p>
          <h1 className="lib-title">Exam revision</h1>
          <p className="lib-hello">Assalāmu ʿalaykum, {firstName}</p>
        </div>
        <div className="lib-actions">
          <button className="round-btn" onClick={onLeaderboard} aria-label="Class leaderboard">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M9 20h6M10 17h4" />
            </svg>
          </button>
          <button className="avatar" onClick={onAccount} aria-label="Account">
            {user?.avatarUrl ? <img src={user.avatarUrl} alt="" referrerPolicy="no-referrer" /> : initials(user?.name ?? '?')}
            <span className={'sync-dot sync-' + sync} aria-hidden="true" />
          </button>
        </div>
      </header>

      {status === 'guest' && (
        <div className="banner">
          <p>
            <b>Guest mode.</b> Progress stays on this device.{' '}
            {HAS_SUPABASE ? 'Sign in to sync and join the leaderboard.' : 'Sign-in turns on once Supabase is connected.'}
          </p>
          {HAS_SUPABASE && <button className="chip on" onClick={onSignIn}>Sign in</button>}
        </div>
      )}
      {status === 'demo' && (
        <div className="banner banner-gold">
          <p>
            <b>Demo mode.</b> Supabase keys aren’t set yet, so you’re previewing as an admin. Edits stay on this device.
          </p>
        </div>
      )}
      {error && source === 'supabase' && <p className="note note-red">Couldn’t load live content: {error}</p>}

      {next && (
        <section className="hero">
          <p className="hero-kicker">Next exam · {shortDate(next[0])}</p>
          <div className="hero-row">
            <div className="hero-count">
              {daysUntil(next[0]) <= 1 ? (
                <span className="hero-word">{countdownLabel(next[0])}</span>
              ) : (
                <>
                  <span className="hero-n">{daysUntil(next[0])}</span>
                  <span className="hero-unit">days</span>
                </>
              )}
            </div>
            <ul className="hero-books">
              {next[1].map((k) => (
                <li key={k.id}>
                  <button onClick={() => onOpenKitab(k.id)}>
                    <span className="arabic" lang="ar">{k.titleArabic}</span>
                    <span><Text>{k.title}</Text></span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="stats" aria-label="Your progress">
        <div>
          <span className="stat-n">{summary.masteryPct}<small>%</small></span>
          <span className="stat-l">Mastery</span>
        </div>
        <div>
          <span className="stat-n">{summary.marksEarned}<small>/{summary.marksTotal}</small></span>
          <span className="stat-l">Marks</span>
        </div>
        <div>
          <span className="stat-n">{summary.dayStreak}<small>d</small></span>
          <span className="stat-l">Streak</span>
        </div>
      </section>

      <section className="subjects" aria-label="Subjects">
        <div className="subject-tabs" role="tablist">
          {(['all', ...subjects] as (Subject | 'all')[]).map((s) => {
            const n = s === 'all' ? kitabs.length : kitabs.filter((k) => k.subject === s).length;
            return (
              <button
                key={s}
                role="tab"
                aria-selected={activeSubject === s}
                className={'subject-tab' + (activeSubject === s ? ' on' : '')}
                onClick={() => pickSubject(s)}
              >
                <Text>{s === 'all' ? 'All' : s}</Text>
                <span className="subject-n">{n}</span>
              </button>
            );
          })}
        </div>
        <KeywordBar
          title={`Key terms · ${activeSubject === 'all' ? 'all subjects' : activeSubject}`}
          keywords={keywords}
          selected={selected}
          onToggle={toggle}
          onClear={() => setPicked([])}
        />
        {selected.length > 0 && (
          <div className="kw-results">
            <p className="label">
              {matches.length} matching note{matches.length === 1 ? '' : 's'}
            </p>
            <ul>
              {matches.map((e) => {
                const k = kitabs.find((x) => x.id === e.kitabId);
                return (
                  <li key={e.id}>
                    <button className="kw-result" onClick={() => onOpenEntry(e.kitabId, e.id, selected)}>
                      <span className="kw-result-top">
                        <span className="badge-gold">{k?.entryLabel} {e.position}</span>
                        <span className="small muted"><Text>{k?.title ?? ''}</Text></span>
                      </span>
                      <span className="kw-result-title"><Text>{e.title}</Text></span>
                      <span className="kw-result-tags">
                        {(e.keywords ?? [])
                          .filter((x) => selected.includes(x))
                          .map((x) => (
                            <KeywordTag key={x} keyword={x} />
                          ))}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </section>

      <section className="timetable">
        <h2 className="h2">{activeSubject === 'all' ? 'Timetable & books' : <><Text>{activeSubject}</Text> · books</>}</h2>
        {days.length === 0 && <p className="small muted">No books in this subject yet.</p>}
        {days.map(([date, ks]) => {
          const n = daysUntil(date);
          return (
            <div key={date} className={'tt-day' + (n < 0 ? ' past' : '')}>
              <div className="tt-date">
                <span className="tt-dow">{shortDate(date)}</span>
                <span className={'tt-count' + (n >= 0 && n <= 3 ? ' soon' : '')}>{countdownLabel(date)}</span>
              </div>
              <div className="tt-books">
                {ks.map((k) => {
                  const list = entriesFor(k.id);
                  const mastered = list.filter((e) => entryStanding(e, data.grades).status === 'mastered').length;
                  const revise = list.filter((e) => entryStanding(e, data.grades).needsRevision).length;
                  return (
                    <button key={k.id} className="kcard" onClick={() => onOpenKitab(k.id)}>
                      <span className="kcard-top">
                        <span className="tag tag-subject">{k.subject}</span>
                        {k.examFormat.map((f) => (
                          <span key={f} className="tag">{f}</span>
                        ))}
                      </span>
                      <span className="kcard-titles">
                        <span className="kcard-title"><Text>{k.title}</Text></span>
                        <span className="arabic kcard-ar" lang="ar">{k.titleArabic}</span>
                      </span>
                      <span className="kcard-syl">
                        <b>{k.pages}</b> · <Text>{k.syllabus}</Text>
                      </span>
                      <span className="kcard-foot">
                        <span className="bar"><span style={{ width: `${list.length ? (mastered / list.length) * 100 : 0}%` }} /></span>
                        <span className="kcard-meta">
                          {selected.length
                            ? `${list.filter((e) => matchesKeywords(e, selected)).length} matching · tap a note above`
                            : list.length === 0
                            ? 'No notes yet'
                            : `${mastered}/${list.length} mastered${revise ? ` · ${revise} to revise` : ''}`}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
