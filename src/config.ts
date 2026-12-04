/** Environment config. Copy .env.example → .env.local and fill in. */
export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL?.trim() || '';
export const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() || '';
/** Shows the Admin tab for this email. Writes are still checked by the `admins` table in Supabase. */
export const INITIAL_ADMIN_EMAIL = (import.meta.env.VITE_INITIAL_ADMIN_EMAIL || '').trim().toLowerCase();

/** True once both Supabase keys are set. Until then the app runs in guest / demo mode. */
export const HAS_SUPABASE = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

export const APP_NAME = 'Level 4 Revision Hub';
export const CLASS_NAME = 'Advanced Studies Level 4';
