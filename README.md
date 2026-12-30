# ISACQ Club — Site full-stack
Next.js + React + Tailwind + Supabase (PostgreSQL). Par BELKOUZ Mohamed.
## Déploiement (comme BELORA)
1. Supabase : nouveau projet `isacq-club` (eu-west-1). SQL Editor : coller `supabase/schema.sql`, Run. Puis `supabase/seed.sql`, Run.
2. GitHub : nouveau repo `isacq-club-site`, Upload files en glissant les dossiers (src, supabase, public) + fichiers racine.
3. Vercel : Import du repo, variables d'environnement :
   - NEXT_PUBLIC_SUPABASE_URL = URL du projet Supabase
   - NEXT_PUBLIC_SUPABASE_ANON_KEY = Publishable key
   Deploy.
4. Google login : Google Cloud OAuth (origine = URL Vercel, redirect = https://<projet>.supabase.co/auth/v1/callback), activer Google dans Supabase Authentication, Site URL = URL Vercel, Redirect = URL/compte.
5. Admin : se connecter une fois sur /compte, puis SQL :
   `insert into public.profiles(id,email,role) select id,email,'admin' from auth.users where email='mohamedbelkouz1@gmail.com' on conflict(id) do update set role='admin';`
6. Admin /admin : événements, actualités, membres (CRUD + upload image), liste des inscriptions.
