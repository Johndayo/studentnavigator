# Student Navigator

[![Live site](https://img.shields.io/badge/live-studentnavigator.site-14B8A6)](https://studentnavigator.site)

**Student Navigator** is a mobile-first digital guide for university students in Nigeria. It turns fragmented admission and campus processes into clear, personalized, step-by-step tasks.

The live application is available at **[studentnavigator.site](https://studentnavigator.site)**.

## What it does

Student Navigator helps students move through university processes by:

- Personalizing guidance for their institution, faculty, department, and level
- Breaking tasks into actionable steps with required documents, locations, deadlines, and tips
- Tracking completed steps and overall process progress
- Allowing students to set personal due dates and receive browser reminders
- Showing community updates about real changes on campus
- Providing staff tools for moderating updates, managing guides, and administering the student team

The app currently includes onboarding data for more than 100 Nigerian institutions, including federal, state, private, and nursing institutions.

## Core features

### Personalized onboarding

Students create a profile by selecting:

- Institution
- Faculty
- Department
- Academic level
- Where they are currently in the university journey

The dashboard starts from the student's selected stage and keeps completed stages available for review.

### Step-by-step process guides

The built-in guide library contains 16 common university processes, including:

- JAMB CAPS admission acceptance
- Post-UTME
- Acceptance fee payment
- Admissions clearance
- Faculty and department clearance
- Medical and hostel registration
- Course registration
- Examination and student ID processes

Published institution guides from Supabase take priority for a selected school. If no published guide exists, the app automatically falls back to the built-in guide templates.

### Personal task management

Students can:

- Complete or reopen individual steps
- Monitor progress for each process
- Add and clear due dates for steps
- See overdue and upcoming deadlines
- Enable browser notifications for steps due within two days

### Documents and deadlines

The dashboard provides a document checklist and a combined deadline view for personal step dates and general campus alerts.

### Community updates

Students can submit changes or notices for their institution. Submissions remain pending until an admin or moderator approves or rejects them.

Moderators can also use an AI-assisted review function to produce a recommendation and confidence level. The final publishing decision remains with staff.

### Staff administration

The staff-only admin panel supports:

- Student account listing
- Community update moderation
- Institution guide editing and publishing
- Manual or AI-generated draft guides
- Admin-only staff role management

Role checks use the `user_roles` table and the `has_role` database function; staff roles are not stored on student profiles.

## Tech stack

- **Frontend:** React 18, TypeScript, Vite
- **Styling:** Tailwind CSS, shadcn/ui, Radix UI
- **Routing and state:** React Router, TanStack Query
- **Backend:** Supabase Auth, Postgres, Row Level Security
- **Edge functions:** Supabase Functions
- **Animations:** Framer Motion
- **Testing:** Vitest, Testing Library

## Project structure

```text
src/
  assets/                Images and static assets
  components/            Shared UI and feature components
  contexts/              Authentication context
  data/                  Institution and process templates
  hooks/                 Student profile, guides, progress, and reminder hooks
  lib/                   Reusable helpers and tests
  pages/                 Application routes
  integrations/supabase/ Supabase client and generated database types
supabase/
  functions/             AI guide and update review edge functions
  migrations/            Database schema and security migrations
```

## Local development

### Prerequisites

- Node.js 18 or newer
- npm
- A Supabase project

### Setup

1. Clone the repository and install dependencies:

```bash
npm install
```

2. Create a local environment file:

```bash
cp .env.example .env
```

3. Add the Supabase project URL and anonymous key:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

4. Start the development server:

```bash
npm run dev
```

The app is served by Vite, usually at `http://localhost:5173`.

## Supabase setup

Apply the migrations in `supabase/migrations/` to create the authentication-backed student profile, process progress, guide, update moderation, and role-management tables.

Deploy the edge functions in `supabase/functions/` if you need:

- `generate-guide` for staff AI guide drafts
- `review-update` for AI-assisted community update reviews

Configure each function's required provider credentials in your Supabase project environment. AI drafts are saved as drafts and must be reviewed or published by staff.

## Available scripts

```bash
npm run dev       # Start the Vite development server
npm run build     # Create a production build
npm run preview   # Preview the production build
npm run test      # Run Vitest once
npm run test:watch
npm run lint      # Run ESLint
```

## Implementation notes

- Published guides come from `institution_guides`; built-in guides in `universityData.ts` are the fallback and template library.
- Student progress and due dates are stored per account.
- Browser reminders run locally once per step per day and are independent of server push notifications.
- Community and AI-generated updates only become public after staff approval or publication.
- The admin student list uses the staff-only `admin_list_users` database function so student emails are not exposed directly to the browser.

## Contributing

1. Create a branch from `main`.
2. Make focused changes that preserve the existing mobile-first experience.
3. Run the relevant tests and lint checks.
4. Open a pull request with a clear description and screenshots for UI changes.
