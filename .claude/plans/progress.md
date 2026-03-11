## Session 2026-03-10

- **Status**: in-progress
- **Completed**:
  - Initialized Next.js 16 project with TypeScript, Tailwind CSS v4, ESLint
  - Built all section components: Hero, StickyNav, HerStory, Music, AudioStories, ShareMemory, MemoriesWall, Footer
  - Built shared UI: SectionWrapper, ScrollFadeIn, TimelineItem
  - Built API route /api/memories with honeypot anti-spam, multi-photo upload
  - Configured Supabase (storage + database)
  - Added Spotify playlist embed
  - Diagnosed and fixed Supabase issues:
    - Storage RLS policies for anonymous uploads (user applied)
    - Custom schema `carol_chase_memoriam` not exposed via PostgREST (PGRST106)
    - Switched to `public` schema — dropped custom schema, recreated `memories` table in public
    - Fixed column mismatch: old table had `photo_url TEXT`, code sends `photo_urls JSONB`
  - Merged PhotoGallery + MemoriesWall into single "Photos & Memories" section
  - Deleted placeholder PhotoGallery component
  - Added console.error logging to all Supabase error paths in API route
  - Build passes clean
- **Next**:
  1. Deploy to Vercel (user connecting GitHub repo)
  2. Set Supabase env vars in Vercel
  3. Configure next/image remotePatterns for Supabase storage domain
  4. Add real photos via the upload form
  5. Fill in timeline dates (family knowledge needed)
  6. Record and add audio interviews
- **Blockers**: none
- **Decisions**:
  - Using `public` schema (not custom schema) — PostgREST only exposes public by default
  - All photos come from user uploads via ShareMemory form (no separate curated gallery)
  - Merged photo sections into single "Photos & Memories" section
