# Project operating rules

## Product intent
A single-page, cinematic surprise for a private recipient. Preserve the restrained editorial direction, dark palette, red accent, U2 reveal, event details and scroll-scrubbed video sequence. Do not add unrelated sections, libraries, trackers, forms or external assets.

## Architecture
- `public/` is the complete static deployment root for Vercel.
- `public/index.html` owns semantic structure and metadata.
- `public/css/styles.css` owns design tokens, layout, responsive rules and motion preferences.
- `public/js/main.js` owns scroll progress and video seeking only.
- `public/assets/` contains the locally hosted media. Keep filenames and paths in sync.
- `docs/` documents implementation and QA decisions.
- `.agents/skills/` contains project-specific agent playbooks; read the relevant one before editing its domain.

## Non-negotiable quality gates
1. Never replace the supplied video, poster or ticket reference with guessed external assets.
2. Keep the experience usable if video loading fails; event details must remain available.
3. Respect `prefers-reduced-motion`; do not autoplay audio.
4. Keep scroll work passive and coalesced with `requestAnimationFrame`; never attach expensive layout reads to every scroll event outside the single update path.
5. Avoid third-party runtime dependencies for this static microsite.
6. Run `npm run check` before committing. Verify mobile and desktop behavior after deployment.
7. Do not claim a deployment is live until the production URL responds and the media assets return HTTP 200.

## Deployment
Vercel is the only deployment target. GitHub is the source repository. Vercel Git integration should deploy production from `main`; preview deployments should be generated for pull requests. Output directory is `public`; no framework build is required.
