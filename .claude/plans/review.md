VERDICT: PASS WITH NOTES
CONFIDENCE: HIGH

## Issues Found

1. [SEVERITY: critical] Anonymous INSERT policy with no rate limiting or abuse protection.
   The RLS policy `"Anyone can insert memories" ON memories FOR INSERT WITH CHECK (true)` combined with a public API endpoint means anyone who discovers the URL can spam the database with unlimited garbage rows. The plan acknowledges "no moderation" but dismisses it as "audience is family/friends sharing a private URL." A URL is not an access control. Bots will find it, and there is no DELETE policy so cleanup requires manual Supabase dashboard intervention.
   -> Add at minimum: (a) a simple honeypot field or Turnstile/hCaptcha on the form, (b) server-side rate limiting on the API route (e.g., IP-based with an in-memory map or Vercel KV), (c) a reasonable INSERT rate limit via Supabase's `pg_net` or a database trigger. For V1 under time pressure, a honeypot field is nearly zero effort.

2. [SEVERITY: critical] Anonymous file uploads to a public Storage bucket with no server-side validation.
   The plan says "5MB limit" but only mentions client-side validation. The API route accepts FormData and uploads directly to Supabase Storage. Without server-side file type validation and size enforcement, an attacker can upload arbitrary files (executables, HTML with scripts, etc.) to a publicly readable bucket. Supabase Storage serves files with their original Content-Type, so a malicious HTML file becomes a hosted XSS vector on your Supabase domain.
   -> In the API route: validate Content-Type is image/* only, enforce max size server-side, and consider generating a random filename to prevent path traversal. Also set Content-Disposition: attachment on the storage bucket policy if possible.

3. [SEVERITY: major] Vercel serverless 4.5MB body limit vs. 5MB client-side validation.
   The plan notes this under Risks but the stated fix is wrong: "5MB client-side validation covers this" does not cover it. A 4MB image plus FormData overhead (name, relationship, message fields, multipart boundary) can exceed 4.5MB. Client-side validation is also bypassable.
   -> Set the client-side image limit to 4MB (not 5MB) and enforce the same limit server-side in the API route before attempting the Supabase upload.

4. [SEVERITY: major] No error handling strategy for Supabase outages or API failures.
   The plan specifies no behavior for when Supabase is unreachable. The MemoriesWall fetch fails, the ShareMemory submit fails -- what does the user see? The acceptance criteria say "submits to Supabase (verifiable in dashboard)" but not "shows meaningful error on failure."
   -> Define error states: MemoriesWall should show a fallback message ("Memories are temporarily unavailable"), ShareMemory should show a user-friendly toast/banner on submit failure with a retry option. The API route should return structured error responses, not bare 500s.

5. [SEVERITY: major] No UPDATE or DELETE RLS policies, but also no admin interface.
   If a family member submits a memory with a typo, or if spam gets through, there is no way to fix or remove it without direct Supabase dashboard access. This is acceptable for V1 only if someone on the team has Supabase dashboard access and knows how to use it.
   -> Acknowledge this as a known V1 limitation in the plan and ensure the Supabase project owner has dashboard access documented. Consider adding a simple admin route behind a password in V2.

6. [SEVERITY: major] GET /api/memories has no pagination.
   The plan says "GET (list memories)" with no mention of pagination or limits. If the site is successful and 500 memories are submitted, the GET endpoint returns all of them in a single payload, and the MemoriesWall renders all 500 at once. This is an unbounded list -- a performance concern the spec explicitly asks reviewers to flag.
   -> Add `LIMIT 50` to the query with a "Load more" button, or at minimum `ORDER BY created_at DESC LIMIT 100` as a hard cap for V1.

7. [SEVERITY: minor] Spotify embed in an iframe is a brittle integration.
   Spotify can change embed behavior, rate-limit embeds, or block them from certain referrers. The plan correctly notes the 30-second preview limitation. However, there is no fallback if the iframe fails to load (network error, Spotify changes policy). The user would see a blank rectangle.
   -> Wrap the iframe in a container with a fallback message like "Music player unavailable -- visit our Spotify playlist directly" with a link.

8. [SEVERITY: minor] `framer-motion` is a large dependency (~30KB gzipped) for scroll fade-in animations only.
   The plan uses Framer Motion solely for a `ScrollFadeIn` wrapper. CSS `@keyframes` with `IntersectionObserver` or the native CSS `animation-timeline: scroll()` property achieves the same effect at zero bundle cost.
   -> Consider replacing with a lightweight CSS + IntersectionObserver approach. If the team already knows Framer Motion and values developer velocity for V1, this is acceptable but should be noted as tech debt.

9. [SEVERITY: minor] No input sanitization mentioned for the `name`, `relationship`, or `message` fields.
   The message has a 2000-char CHECK constraint in Postgres, but `name` and `relationship` are unbounded `TEXT NOT NULL`. There is no mention of HTML sanitization when rendering submitted memories, which could allow stored XSS if React's default escaping is bypassed (e.g., via `dangerouslySetInnerHTML` or rendering in an attribute).
   -> Add CHECK constraints to `name` (max 100 chars) and `relationship` (max 100 chars) in the schema. In the API route, trim and validate all text fields server-side. Confirm that the MemoriesWall component never uses `dangerouslySetInnerHTML`.

10. [SEVERITY: minor] The plan says "V1 must ship today" but Phase 7 includes Vercel deployment, which requires Supabase project setup, environment variables, DNS configuration, and potentially CORS debugging.
    The plan lists CORS as a risk but provides no mitigation steps or time estimate.
    -> Add an explicit sub-step for Supabase project provisioning (create project, run schema SQL, create storage bucket, copy keys) and CORS configuration. If the domain is not yet purchased, that is a blocker that should be identified now.

## What's Good

- The file tree is well-organized and follows Next.js App Router conventions cleanly. Separation of server/client Supabase clients is correct.
- The phased implementation order is logical: shell first, then static content, then interactive features, then deploy. This minimizes rework.
- The design palette is specific and thoughtful. Having exact hex values prevents bikeshedding.
- The Supabase schema is simple and appropriate for the use case. RLS is enabled from the start (not bolted on later).
- The plan correctly identifies the Vercel body size limit as a risk, even if the mitigation needs adjustment.
- Timeline data is externalized into `constants.ts` rather than scattered across components, which makes future edits easy for non-developers if paired with a simple editing workflow.

## QUESTIONS_FOR_HUMAN

- Does the family member managing this site have Supabase dashboard access? If not, who handles content moderation and spam cleanup?
- Is the Supabase project already provisioned, or does that need to happen as part of this work? The plan does not list it as a step.
- Has a domain been purchased, or will this deploy to a default `*.vercel.app` URL? This affects CORS configuration and OG tag URLs.
