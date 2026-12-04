import { useEffect } from 'react';
import { HAS_SUPABASE } from '../config';
import { useAuth } from '../state/auth';
import { useContent } from '../state/content';
import { useProgress } from '../state/progress';
import { initials } from './Library';

const SYNC_LABEL = { local: 'Saved on this device', syncing: 'Syncing…', synced: 'Synced to your account', error: 'Sync failed — will retry' } as const;

export default function AccountSheet({ open, onClose, onLeaderboard }: { open: boolean; onClose: () => void; onLeaderboard: () => void }) {
  const { user, status, role, signOut } = useAuth();
  const { source } = useContent();
  const { summary, sync } = useProgress();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const tab = open ? 0 : -1;
  return (
    <div className={'sheet-wrap' + (open ? ' open' : '')} aria-hidden={!open}>
      <div className="sheet-scrim" onClick={onClose} />
      <div className="sheet" role="dialog" aria-modal="true" aria-label="Account">
        <div className="sheet-grip" />
        <div className="acct">
          <span className="avatar lg">{user?.avatarUrl ? <img src={user.avatarUrl} alt="" referrerPolicy="no-referrer" /> : initials(user?.name ?? '?')}</span>
          <div>
            <p className="acct-name">{user?.name}</p>
            <p className="small muted">
              {status === 'signed-in' ? user?.email : status === 'demo' ? 'Demo mode' : 'Guest'}
              {role ? ` · ${role}` : ''}
            </p>
          </div>
        </div>
        <dl className="facts acct-facts">
          <div><dt>Progress</dt><dd>{SYNC_LABEL[sync]}</dd></div>
          <div><dt>Content</dt><dd>{source === 'supabase' ? 'Live from the class library' : 'Bundled notes (offline)'}</dd></div>
          <div><dt>Mastery</dt><dd>{summary.mastered}/{summary.entries} entries · {summary.masteryPct}%</dd></div>
        </dl>
        <div className="row-btns">
          <button className="btn" onClick={onLeaderboard} tabIndex={tab}>Leaderboard</button>
          <button className="btn" onClick={() => { onClose(); signOut(); }} tabIndex={tab}>
            {status === 'signed-in' ? 'Sign out' : HAS_SUPABASE ? 'Sign in' : 'Leave'}
          </button>
        </div>
      </div>
    </div>
  );
}
