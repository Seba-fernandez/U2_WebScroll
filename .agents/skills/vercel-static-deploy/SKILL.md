---
name: vercel-static-deploy
description: Deployment and release procedure for this static Vercel project.
---
# Vercel deployment playbook

## Source of truth
- GitHub repository: `Seba-fernandez/U2_WebScroll`.
- Production branch: `main`.
- Vercel owns deployments; do not configure GitHub Pages or duplicate deployment workflows.

## Project settings
- Framework preset: Other.
- Root directory: `.`.
- Build command: `npm run check`.
- Output directory: `public`.
- Install command: leave empty (no dependencies).

## Release gates
1. `npm run check` must pass.
2. Confirm all assets exist in `public/assets/` and are committed.
3. Push/merge to `main`; Vercel Git integration should create a production deployment.
4. Confirm deployment status is Ready.
5. Open the production URL and verify `/`, `/assets/poster.jpg`, `/assets/u2-surprise.mp4`, `/css/styles.css`, `/js/main.js` return success.
6. Test scroll scrubbing, replay, media fallback and reduced motion on mobile and desktop.

Do not mark a release complete based only on a successful Git push or a deployment build. Verify the deployed site and media responses.
