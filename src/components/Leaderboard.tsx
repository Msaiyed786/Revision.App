import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../state/auth';
import { useProgress } from '../state/progress';
import { initials } from './Library';

interface Row {
  display_name: string;
  mastery_pct: number;
  marks_earned: number;
  marks_total: number;
  day_streak: number;
  best_streak: number;
  is_me: boolean;
}

/** Class leaderboard — reads the `get_leaderboard()` RPC (summary columns only, never other students' answers). */
export default function Leaderboard({ onBack }: { onBack: () => void }) {
  const { status, user } = useAuth();
  const { summary } = useProgress();
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const live = !!supabase && status === 'signed-in';

  useEffect(() => {
    if (!live) return;
    supabase!.rpc('get_leaderboard').then(({ data, error: e }) => {
      if (e) setError(e.message);
      else setRows(data as Row[]);
    });
  }, [live]);

  const me: Row = {
    display_name: user?.name ?? 'You',
    mastery_pct: summary.masteryPct,
    marks_earned: summary.marksEarned,
    marks_total: summary.marksTotal,
    day_streak: summary.dayStreak,
    best_streak: summary.bestStreak,
    is_me: true,
  };
  const list = live ? rows ?? [] : [me];

  return (
    <div className="board">
      <header className="lib-head">
        <div>
          <button className="back-link" onClick={onBack}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg> Library
          </button>
          <h1 className="lib-title">Leaderboard</h1>
          <p className="lib-hello">Mastery across all 9 books</p>
        </div>
      </header>

      {!live && (
        <div className="banner">
          <p>
            {status === 'guest' || status === 'demo'
              ? 'The class leaderboard appears once you sign in with your class account. Here is your own standing.'
              : 'Connecting…'}
          </p>
        </div>
      )}
      {error && <p className="note note-red">Couldn’t load the leaderboard: {error}</p>}
      {live && !rows && !error && <p className="small muted">Loading…</p>}

      <ol className="ranks">
        {list.map((r, i) => (
          <li key={i} className={'rank' + (r.is_me ? ' me' : '') + (i < 3 && live ? ' top' : '')}>
            <span className="rank-n">{live ? i + 1 : '—'}</span>
            <span className="rank-av">{initials(r.display_name)}</span>
            <span className="rank-main">
              <span className="rank-name">
                {r.display_name}
                {r.is_me && <span className="tag tag-emerald">You</span>}
              </span>
              <span className="bar"><span style={{ width: `${r.mastery_pct}%` }} /></span>
              <span className="rank-meta">
                {r.marks_earned}/{r.marks_total} marks · {r.day_streak}-day streak · best run {r.best_streak}
              </span>
            </span>
            <span className="rank-pct">
              {r.mastery_pct}
              <small>%</small>
            </span>
          </li>
        ))}
      </ol>
      <p className="small muted board-foot">
        Mastery = entries where every exam question was self-graded with full marks, out of all entries in the 9 books.
      </p>
    </div>
  );
}
