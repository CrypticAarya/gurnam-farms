# Gurnam Farms — Production Setup

## Architecture

- **Frontend:** React + Vite (`frontend/`)
- **Backend:** Supabase Auth + PostgreSQL (`supabase/schema.sql`)
- **No** Express, MongoDB, Mongoose, or custom JWT

## 1. Environment variables

Create `frontend/.env`:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key
```

Get values from **Supabase Dashboard → Project Settings → API**.

## 2. Database & RLS

1. Open **Supabase Dashboard → SQL Editor**
2. Paste and run the full contents of `supabase/schema.sql`
3. Confirm tables: `profiles`, `waitlist`

## 3. Auth settings

In **Authentication → Providers → Email**:

- Enable Email provider
- For production: configure Site URL and redirect URLs to your deployed domain
- Optional: disable “Confirm email” for faster local testing

## 4. Create admin user

1. **Authentication → Users → Add user**
   - Email: `admin@gurnamfarms.com` (or your choice)
   - Password: strong password
2. In **SQL Editor**, promote to admin:

```sql
update public.profiles
set role = 'admin'
where email = 'admin@gurnamfarms.com';
```

If no profile row exists (user created before trigger), insert manually:

```sql
insert into public.profiles (id, email, full_name, role)
select id, email, 'Admin', 'admin'
from auth.users
where email = 'admin@gurnamfarms.com'
on conflict (id) do update set role = 'admin';
```

## 5. Run locally

```bash
cd frontend
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## 6. Routes

| Route | Access |
|-------|--------|
| `/` | Public |
| `/signup` | Guests — customer registration |
| `/login` | Guests — customer or admin login |
| `/join` | Customers only — waitlist form |
| `/dashboard` | Customers only — status & profile |
| `/admin` | Admins only — CRM dashboard |

## 7. Testing checklist

1. **Customer signup** at `/signup` → profile created with `role = customer`
2. **Customer login** → redirects to `/dashboard`
3. **Waitlist** at `/join` → saves row with `user_id`
4. **Customer dashboard** → shows status tracker and admin notes
5. **Admin login** → redirects to `/admin` (non-admins blocked)
6. **Admin** search, filters, status toggles, notes, WhatsApp link, delete
7. **RLS** — customer cannot read other customers’ rows (test with second account)

## 8. Deploy

Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` on your host (Vercel, Netlify, etc.), then deploy `frontend/dist` from `npm run build`.

## Assets: Hero video and imagery

- Place optimized hero video and poster in `frontend/public/`:
   - `hero-drone.mp4` (muted, optimized h264/AV1, low bitrate for web, max ~6-8s loop)
   - `hero-poster.jpg` (1200–2400px width, compressed)
- Add farm photography used across pages under `frontend/public/assets/` and reference via `/assets/your-image.jpg` in components.
- Ensure videos are not larger than necessary; use web-friendly codecs and serve with `preload="none"` (already configured).

Note: The app expects `/hero-drone.mp4` and `/hero-poster.jpg` to exist in production for the hero experience.
