# Level 4 Revision Hub


Mobile-first exam revision app for **Advanced Studies Level 4**: 9 kitabs, each with
**Study**, **Exam Prep** (exam-paper simulator with self-grade checklist) and a **Translate Game**,
plus a class **Leaderboard** and a role-protected **Admin Studio** for publishing notes.

Runs immediately with no backend (guest mode, bundled notes). Add Supabase keys to turn on
accounts, progress sync, the leaderboard and live publishing.

```
npm install
npm run dev            # http://localhost:5173
npm run build          # Vercel build → dist/
npm run build:single   # one self-contained dist/index.html (offline preview)
npm run seed:sql       # regenerate supabase/seed.sql from src/data
```

---

## 1. Supabase (≈10 minutes)

1. Create a project at supabase.com.
2. **SQL Editor** → paste and run `supabase/schema.sql`, then `supabase/seed.sql`.
   Both are safe to re-run; seed never overwrites entries edited in the Admin Studio.
3. Make yourself admin — in the SQL Editor (same email as `VITE_INITIAL_ADMIN_EMAIL`):
   ```sql
   insert into public.admins (email, role) values (lower('you@example.com'), 'admin')
     on conflict (email) do update set role = 'admin';
   ```
4. **Authentication → Providers**
   - Email: on. Keep **Confirm email** ON (admin rights are matched by email, so it must be verified).
   - Google: add the OAuth client ID/secret from Google Cloud Console.
   - Apple: add the Services ID, key and team ID from your Apple Developer account.
5. **Authentication → URL Configuration**: Site URL = your Vercel URL; add `http://localhost:5173`
   and your Vercel URL(s) to Redirect URLs.
6. **Project Settings → API**: copy the Project URL and `anon` public key.

## 2. Environment

```
cp .env.example .env.local
```
| Variable | What |
| --- | --- |
| `VITE_SUPABASE_URL` | Project URL |
| `VITE_SUPABASE_ANON_KEY` | `anon` public key (safe in the browser; RLS protects data) |
| `VITE_INITIAL_ADMIN_EMAIL` | Shows the Admin tab for this email |

## 3. GitHub → Vercel

```
git init && git add . && git commit -m "Level 4 Revision Hub"
git remote add origin git@github.com:<you>/level4-revision-hub.git
git push -u origin main
```
Vercel → **Add New Project** → import the repo (framework: Vite, settings come from `vercel.json`)
→ add the three env vars → Deploy. Put the Vercel URL into Supabase step 5.

---

## How access works

| Who | Can |
| --- | --- |
| Guest (no account) | Everything except leaderboard; bundled notes; progress on this device only |
| Student (signed in) | Read all kitabs & entries; read/write **only their own** `user_progress` |
| Teacher (`admins.role = 'teacher'`) | + create / edit / delete entries and book settings |
| Admin (`admins.role = 'admin'`) | + add / remove teachers and admins |

- Enforced by Row-Level Security in `supabase/schema.sql` (tested: students cannot write entries,
  read others' progress, or add themselves as admin; anonymous requests are denied).
- The leaderboard uses `get_leaderboard()`, which returns summary columns only — never answers or drafts.
- `VITE_INITIAL_ADMIN_EMAIL` only controls whether the tab is shown; database writes still require a row in `admins`.
- Progress is self-graded, so leaderboard numbers are as honest as the students.
- **Demo mode**: while Supabase keys are missing, the login screen offers "Preview as admin" so you can try
  the Admin Studio locally. Edits stay on that device. It disappears once keys are set.

## Adding notes, book by book

**Admin Studio → Content** → pick the book → **New …**. Every field is a form:
Arabic text, translation, page reference, explanation sections, comparative tabs
(Ḥanafī / Shāfiʿī / Other madhhabs for Fiqh, Uṣūl and Ḥadīth books — Core rule / Examples /
Key definitions for Balāghah, Arabic and Ṣarf), exam questions with marking checklists, and
Translate Game rounds. **Publish** pushes to every student instantly (Supabase Realtime).

For bulk work, switch the editor to **JSON** and paste a whole entry (shape: `EntryContent` in
`src/data/schema.ts`). Validation runs before publishing.

Translate Game rounds: prefer sentences whose word order **changes** in English
(verb–subject inversion, kāna before its ism, a pronoun like بِهِ moving to the end). 3–4 phrases.

## Project structure

```
src/
  config.ts                 env + feature flags
  data/
    schema.ts               all content types (Kitab, Entry, ExamPrompt, TranslationRound…)
    kitabs.ts               the 9 books: exam dates, pages, syllabus
    hadiths.ts              al-Arbaʿūn sample data (original shape)
    seed.ts                 bundled entries (hadiths → Entry adapter)
  state/
    auth.tsx                Supabase auth (Google, Apple, email), guest & demo modes, admin role
    content.tsx             kitabs + entries from Supabase (live) or bundled seed
    progress.tsx            grades, Needs Revision, streaks; localStorage + sync to user_progress
  components/
    Library.tsx             home: next-exam countdown, stats, timetable of books
    StudyView.tsx           Arabic / translation / notes / comparative tabs
    ExamPaper.tsx           exam-paper simulator + self-grade checklist
    TranslateGame.tsx       order → build translation game
    EntrySheet.tsx          per-book index with status badges, filter, reset
    Leaderboard.tsx, AuthScreen.tsx, AccountSheet.tsx, TopBar.tsx, BottomNav.tsx
    admin/                  AdminStudio (Content · Books · Team), EntryEditor, form fields
supabase/schema.sql         tables, helper functions, RLS, realtime
supabase/seed.sql           generated: 9 kitabs + sample entries
scripts/gen-seed.ts         generator for seed.sql
```

## localStorage keys (prefix `arbaun:`)

`progress-v3:<userId|guest|demo>` · `drafts-v3` · `content-local-v1` (demo edits) · `auth-mode` ·
`kitab` · `entryIdx` · UI toggles. Progress from the earlier single-book version migrates automatically for guests.
