# Student Navigator

[Student Navigator](https://www.studentnavigator.site) helps Nigerian university freshers navigate admission and clearance with school-specific guides, document checklists, and progress tracking.

## Tech stack

- React 18 and TypeScript, built with Vite
- Tailwind CSS
- Supabase Auth, Postgres, and Edge Functions
- Vercel hosting and client-side routing

## Local development

Requirements: Node.js 18+ and npm.

```bash
git clone https://github.com/Johndayo/studentnavigator.git
cd studentnavigator
npm install
```

Create `.env.local` in the project root and provide your Supabase project values:

```env
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

`VITE_SUPABASE_PUBLISHABLE_KEY` may be used instead of `VITE_SUPABASE_ANON_KEY`. Do not commit `.env.local` or put private service-role keys in client-side environment variables.

Run the development server and create a production build with:

```bash
npm run dev
npm run build
```

Vite serves the app locally at `http://localhost:5173` by default.

## Deployment and authentication

Vercel automatically deploys connected repository changes. The root `vercel.json` rewrites client-side routes to `/index.html`, allowing direct visits and refreshes on routes such as `/privacy`, `/terms`, and `/auth`.

For Google sign-in, enable Google as a Supabase Auth provider and configure its OAuth client in Google Cloud. Use the callback URI shown by Supabase (typically `https://<project-ref>.supabase.co/auth/v1/callback`) as an authorized redirect URI in Google Cloud. In Supabase Auth URL Configuration, set the production Site URL to `https://www.studentnavigator.site` and allow both that origin and `http://localhost:5173` as redirect URLs.

## Policies and support

- [Privacy Policy](https://www.studentnavigator.site/privacy)
- [Terms of Service](https://www.studentnavigator.site/terms)
- Support: [johnstephenosu@gmail.com](mailto:johnstephenosu@gmail.com)
