# Deskly

A personal workspace: public portfolio, client management, project tracking, and payment receipts — built with React + Supabase.

**Slogan:** *Good people doing good work, so you don't have to worry.*

---

## What's included (Phase 1)

- **Public landing page** — portfolio, services, contact form (`/`)
- **Login** — Supabase email/password auth (`/login`)
- **Dashboard** (`/dashboard`) — protected, role-aware:
  - **Overview** — quick stats
  - **Clients** — add/view clients (Owner only)
  - **Client Detail** — project + payment history per client
  - **Projects** — Owner sees/manages all; Members can only update the *status* of projects assigned to them
  - **Payments & Receipts** — record a payment, auto-generate a numbered PDF receipt with your signature (Owner only)
  - **Personal** — private notes + expense tracker + real profit calculation (Owner only)
  - **Settings** — business name + signature upload used on receipts

Light/dark theme toggle is available everywhere (top of sidebar / landing page header).

---

## 1. Set up Supabase

1. Go to [supabase.com](https://supabase.com) and create a free project.
2. In your project dashboard, go to **SQL Editor → New Query**.
3. Open `supabase/schema.sql` from this project, copy all of it, paste it into the SQL editor, and click **Run**.
   - This creates all tables (clients, projects, payments, receipts, notes, expenses, settings, profiles) and sets up the security rules (Row Level Security) that enforce Owner vs Member permissions.
   - **Important:** the *first person* who signs up automatically becomes the `owner`. Everyone after that defaults to `member`. Make sure you (Praveen) sign up first!
4. Go to **Project Settings → API**. Copy your **Project URL** and **anon public key**.

## 2. Connect the app to Supabase

1. In this project folder, copy `.env.example` to a new file named `.env`.
2. Paste your Project URL and anon key:
   ```
   VITE_SUPABASE_URL=your_project_url_here
   VITE_SUPABASE_ANON_KEY=your_anon_key_here
   ```

## 3. Run it locally

```bash
npm install
npm run dev
```

Open the URL it gives you (usually `http://localhost:5173`).

## 4. Create your account

1. Since there's no signup page yet, create your first user directly in Supabase:
   - Go to **Authentication → Users → Add user** in the Supabase dashboard.
   - Enter your email and a password.
2. Go to `/login` in the app and sign in with those credentials. You'll be the `owner` automatically (since you're the first user).

## 5. Deploy it (so it's live on the internet)

The easiest option is **Vercel**:
1. Push this project to a GitHub repo.
2. Go to [vercel.com](https://vercel.com), import the repo.
3. Add the same two environment variables (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) in Vercel's project settings.
4. Deploy. You'll get a live URL you can share.

---

## Adding a team member later

1. Have them sign up (or you create their user in Supabase Authentication).
2. They'll default to `role = 'member'` automatically.
3. To assign them a project: in Supabase's **Table Editor**, open the `projects` table and set their user ID in the `assigned_to` column for the relevant project. (A proper "assign" dropdown in the UI can be added in Phase 2.)

## What's next (not built yet)

- AI chatbot (Module 8 from the plan)
- Invite-by-email flow for adding members from the UI directly
- Client-facing portal (currently clients don't log in, by design)

---

Built with React, React Router, Tailwind CSS, Supabase, and jsPDF.
