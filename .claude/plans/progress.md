## Session 2026-03-10
- **Status**: in-progress
- **Completed**:
  - Initialized Next.js 16 project with TypeScript, Tailwind CSS v4, ESLint
  - Installed @supabase/supabase-js
  - Set up Claude Code agentic template (.claude/ directory with commands, agents, rules, skills)
  - Created CLAUDE.md with project-specific config
  - Built warm color theme (golds, sage, warm whites, rose, brown) via Tailwind v4 @theme
  - Built all 8 section components: Hero, StickyNav, HerStory (timeline), PhotoGallery, Music, AudioStories, ShareMemory, MemoriesWall, Footer
  - Built shared UI: SectionWrapper, ScrollFadeIn (CSS + IntersectionObserver), TimelineItem
  - Built API route /api/memories with honeypot anti-spam, server-side file validation, multi-photo upload
  - Configured Supabase clients for carol_chase_memoriam schema
  - Updated bucket name to carol-chase-memoriam-photos
  - Updated ShareMemory form to support multiple photo uploads with previews
  - Build and lint pass clean
- **Next**:
  1. Create memories table in Supabase (with photo_urls JSONB column)
  2. Run Supabase SQL schema
  3. Add real photos to the gallery
  4. Add Spotify playlist ID
  5. Record and add audio interviews
  6. Deploy to Vercel
- **Blockers**: Supabase memories table not yet created (user needs to run SQL)
- **Decisions**:
  - Tailwind v4 (came with Next.js 16) — uses @theme inline in CSS, not tailwind.config.ts
  - System fonts (Georgia serif, system sans) — no Google Fonts for performance
  - CSS + IntersectionObserver for animations instead of framer-motion
  - Supabase custom schema: carol_chase_memoriam (not public)
  - Storage bucket: carol-chase-memoriam-photos (existing)
  - photo_urls stored as JSONB array (supports multiple photos per memory)
  - Publishable key (sb_publishable_) is the new Supabase anon key format

## Session 2026-03-10 (continued)
- **Status**: in-progress
- **Completed**:
  - Added Spotify playlist embed (ID: 54gni50qkazNMaQW7G7ydE)
  - User ran memories table SQL in Supabase
  - Diagnosed upload failure: storage RLS blocks anonymous inserts
  - Provided SQL policies for anonymous INSERT/SELECT on storage bucket
  - User needs to run the storage RLS policies
- **Next**:
  1. Verify photo upload works after RLS policies are applied
  2. Add real photos to the gallery
  3. Deploy to Vercel
  4. Record and add audio interviews
- **Blockers**: Storage RLS policies need to be applied (user running SQL)
- **Decisions**:
  - Tailwind v4 (came with Next.js 16) — uses @theme inline in CSS, not tailwind.config.ts
  - System fonts (Georgia serif, system sans) — no Google Fonts for performance
  - CSS + IntersectionObserver for animations instead of framer-motion
  - Supabase custom schema: carol_chase_memoriam (not public)
  - Storage bucket: carol-chase-memoriam-photos (existing)
  - photo_urls stored as JSONB array (supports multiple photos per memory)
  - Publishable key (sb_publishable_) is the new Supabase anon key format
