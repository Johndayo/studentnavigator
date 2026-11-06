# Project rules

- School guides come from the `institution_guides` table (published rows only); the built-in guides in `universityData.ts` are the fallback and the template list. Why: staff can edit content without code changes.
- Admin/moderator checks use `user_roles` + `has_role`; staff team changes go through admin-only database functions. Why: roles must never be stored on profiles or client-side.
- AI guide drafts are created by the `generate-guide` backend function and always saved as drafts. Why: nothing AI-written goes live without staff review.
- Step reminders run in the browser (`src/lib/reminders.ts`), once per step per day. Why: no server push yet; email reminders wait on an email domain.
- AI review of student updates uses the `review-update` backend function; it only recommends, staff still approve or reject. Why: a person makes every publishing decision.
- Admin student list uses the admin_list_users database function (staff-only). Why: student emails live in auth and must never be readable from the browser directly.
