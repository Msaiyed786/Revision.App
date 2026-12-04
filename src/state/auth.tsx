import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Session } from '@supabase/supabase-js';
import { HAS_SUPABASE, INITIAL_ADMIN_EMAIL } from '../config';
import { supabase } from '../lib/supabase';
import { load, save } from '../lib/storage';

/*
  Auth modes
  - signed-in : Supabase session (Google, Apple or email/password)
  - guest     : no account; progress stays in this browser's localStorage
  - demo      : only offered while Supabase keys are missing — a local preview
                of the whole app *including* the Admin Studio. Edits stay on
                this device. Disappears as soon as keys are configured.
*/

export type AuthStatus = 'loading' | 'signed-out' | 'signed-in' | 'guest' | 'demo';
type LocalMode = 'guest' | 'demo' | null;

export interface AppUser {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
}

interface AuthValue {
  status: AuthStatus;
  user: AppUser | null;
  /** Can see and use the Admin Studio. */
  isAdmin: boolean;
  /** Admin role from the `admins` table ('admin' | 'teacher'), if any. */
  role: string | null;
  error: string | null;
  busy: boolean;
  signInWithProvider: (p: 'google' | 'apple') => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<boolean>;
  signUpWithEmail: (email: string, password: string, name: string) => Promise<'signed-in' | 'confirm' | false>;
  continueAsGuest: () => void;
  startDemo: () => void;
  signOut: () => Promise<void>;
  refreshAdmin: () => Promise<void>;
  clearError: () => void;
}

const Ctx = createContext<AuthValue | null>(null);

function toUser(s: Session | null): AppUser | null {
  const u = s?.user;
  if (!u) return null;
  const meta = (u.user_metadata ?? {}) as Record<string, string | undefined>;
  const email = (u.email ?? '').toLowerCase();
  return {
    id: u.id,
    email,
    name: meta.full_name || meta.name || email.split('@')[0] || 'Student',
    avatarUrl: meta.avatar_url || meta.picture,
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(!HAS_SUPABASE);
  const [localMode, setLocalMode] = useState<LocalMode>(() => {
    const m = load<LocalMode>('auth-mode', null);
    return m === 'demo' && HAS_SUPABASE ? null : m;
  });
  const [role, setRole] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setReady(true);
    });
    const { data } = supabase.auth.onAuthStateChange((_e, s) => {
      setSession(s);
      if (s) {
        setLocalMode(null);
        save('auth-mode', null);
      }
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const user = useMemo(() => toUser(session), [session]);

  const refreshAdmin = useCallback(async () => {
    if (!supabase || !user) return setRole(null);
    const { data, error: e } = await supabase.rpc('admin_role');
    setRole(e ? null : ((data as string | null) ?? null));
  }, [user]);
  useEffect(() => {
    refreshAdmin();
  }, [refreshAdmin]);

  const status: AuthStatus = !ready ? 'loading' : user ? 'signed-in' : localMode ?? 'signed-out';
  const isAdmin =
    status === 'demo' || (status === 'signed-in' && (!!role || (!!INITIAL_ADMIN_EMAIL && user?.email === INITIAL_ADMIN_EMAIL)));

  const run = async <T,>(fn: () => Promise<T>): Promise<T> => {
    setBusy(true);
    setError(null);
    try {
      return await fn();
    } finally {
      setBusy(false);
    }
  };

  const value: AuthValue = {
    status,
    user: user ?? (localMode ? { id: localMode, email: '', name: localMode === 'demo' ? 'Demo admin' : 'Guest' } : null),
    isAdmin,
    role: status === 'demo' ? 'admin' : role,
    error,
    busy,
    signInWithProvider: (provider) =>
      run(async () => {
        if (!supabase) return setError('Add your Supabase keys to enable sign-in.');
        const { error: e } = await supabase.auth.signInWithOAuth({
          provider,
          options: { redirectTo: window.location.origin + window.location.pathname },
        });
        if (e) setError(e.message);
      }),
    signInWithEmail: (email, password) =>
      run(async () => {
        if (!supabase) {
          setError('Add your Supabase keys to enable sign-in.');
          return false;
        }
        const { error: e } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (e) setError(e.message);
        return !e;
      }),
    signUpWithEmail: (email, password, name) =>
      run(async () => {
        if (!supabase) {
          setError('Add your Supabase keys to enable sign-up.');
          return false as const;
        }
        const { data, error: e } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { data: { full_name: name.trim() }, emailRedirectTo: window.location.origin + window.location.pathname },
        });
        if (e) {
          setError(e.message);
          return false as const;
        }
        return data.session ? ('signed-in' as const) : ('confirm' as const);
      }),
    continueAsGuest: () => {
      setLocalMode('guest');
      save('auth-mode', 'guest');
    },
    startDemo: () => {
      if (HAS_SUPABASE) return;
      setLocalMode('demo');
      save('auth-mode', 'demo');
    },
    signOut: async () => {
      if (supabase && session) await supabase.auth.signOut();
      setLocalMode(null);
      save('auth-mode', null);
      setRole(null);
    },
    refreshAdmin,
    clearError: () => setError(null),
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth(): AuthValue {
  const v = useContext(Ctx);
  if (!v) throw new Error('useAuth outside AuthProvider');
  return v;
}
