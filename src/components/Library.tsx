import { useMemo } from 'react';
import type { Kitab } from '../data/schema';
import { CLASS_NAME, HAS_SUPABASE } from '../config';
import { countdownLabel, daysUntil, shortDate } from '../lib/dates';
import { useAuth } from '../state/auth';
import { useContent } from '../state/content';
import { entryStanding, useProgress } from '../state/progress';
import Text from './Text';

interface Props {
  onOpenKitab: (id: string) => void;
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

export default function Library({ onOpenKitab, onLeaderboard, onAccount, onSignIn }: Props) {
  const { user, status } = useAuth();
  const { kitabs, entriesFor, source, error } = useContent();
  const { data, summary, sync } = useProgress();

  // Group by exam date → timetable.
  const days = useMemo(() => {
    const map = new Map<string, Kitab[]>();
    for (const k of [...kitabs].sort((a, b) => a.examDate.localeCompare(b.examDate) || a.position - b.position)) {
      map.set(k.examDate, [...(map.get(k.examDate) ?? []), k]);
    }
    return [...map.entries()];
  }, [kitabs]);

  const next = days.find(([d]) => daysUntil(d) >= 0);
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

      <section className="timetable">
        <h2 className="h2">Timetable &amp; books</h2>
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
