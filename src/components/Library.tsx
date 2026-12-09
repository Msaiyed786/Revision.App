import { useEffect, useMemo, useState } from 'react';
import type { Kitab, Subject } from '../data/schema';
import { CLASS_NAME, HAS_SUPABASE } from '../config';
import { countdownLabel, daysUntil, shortDate } from '../lib/dates';
import { useAuth } from '../state/auth';
import { useContent } from '../state/content';
import { entryStanding, useProgress } from '../state/progress';
import Text from './Text';
import { glossaryCount, GLOSSARY, termId } from '../data/glossary';
import { loadLearned } from './KeyTerms';
import { load, save } from '../lib/storage';

interface Props {
  onOpenKitab: (id: string) => void;
  /** Open a book's Key terms page. */
  onOpenTerms: (kitabId: string) => void;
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

export default function Library({ onOpenKitab, onOpenTerms, onLeaderboard, onAccount, onSignIn }: Props) {
  const { user, status } = useAuth();
  const { kitabs, entriesFor, source, error } = useContent();
  const { data, summary, sync } = useProgress();

  // Subject tabs: All + every subject that has a book, in book order.
  const subjects = useMemo(() => [...new Set(kitabs.map((k) => k.subject))], [kitabs]);
  const [subject, setSubject] = useState<Subject | 'all'>(() => load('libSubject', 'all'));
  const activeSubject = subject !== 'all' && subjects.includes(subject) ? subject : 'all';
  useEffect(() => save('libSubject', activeSubject), [activeSubject]);

  const shownKitabs = useMemo(
    () => (activeSubject === 'all' ? kitabs : kitabs.filter((k) => k.subject === activeSubject)),
    [kitabs, activeSubject],
  );
  const learned = useMemo(loadLearned, []);
  const pickSubject = (s: Subject | 'all') => {
    setSubject(s);
  };

  // Group by exam date → timetable (only books in the chosen subject).
  const days = useMemo(() => {
    const map = new Map<string, Kitab[]>();
    for (const k of [...shownKitabs].sort((a, b) => a.examDate.localeCompare(b.examDate) || a.position - b.position)) {
      map.set(k.examDate, [...(map.get(k.examDate) ?? []), k]);
    }
    return [...map.entries()];
  }, [shownKitabs]);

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
      </section>

      <section className="block terms-books-list" aria-label="Key terms">
        <h2 className="h2">
          Key terms to memorise{activeSubject !== 'all' && <> · <Text>{activeSubject}</Text></>}
        </h2>
        <ul className="terms-rows">
          {[...shownKitabs]
            .sort((a, b) => glossaryCount(b.id) - glossaryCount(a.id) || a.position - b.position)
            .map((k) => {
              const total = glossaryCount(k.id);
              const done = (GLOSSARY[k.id] ?? []).reduce((n, g) => n + g.terms.filter((t) => learned[termId(k.id, t)]).length, 0);
              return (
                <li key={k.id}>
                  <button className={'terms-row' + (total ? '' : ' empty')} onClick={() => onOpenTerms(k.id)}>
                    <span className="terms-row-main">
                      <span className="terms-row-title"><Text>{k.title}</Text></span>
                      <span className="arabic terms-row-ar" lang="ar">{k.titleArabic}</span>
                    </span>
                    <span className="terms-row-meta">
                      {total ? (
                        <>
                          <span><b>{total}</b> terms · {done} learned</span>
                          <span className="bar"><span style={{ width: `${(done / total) * 100}%` }} /></span>
                        </>
                      ) : (
                        'Added with the notes'
                      )}
                    </span>
                  </button>
                </li>
              );
            })}
        </ul>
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
                          {list.length === 0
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
