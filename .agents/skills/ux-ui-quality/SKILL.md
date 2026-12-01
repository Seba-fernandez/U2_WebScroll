---
name: ux-ui-quality
description: Quality standards for visual hierarchy, responsive UI, accessibility and production polish in this project.
---
# UX/UI quality playbook

Before changing UI, identify the user journey and the one primary action: scroll to discover the surprise. Preserve the cinematic focus; do not add navigation or competing CTAs.

## Visual system
- Keep the near-black canvas, warm off-white typography and restrained red accent consistent.
- Use spacing, contrast and typography to establish hierarchy; avoid decorative gradients, shadows or motion without a purpose.
- Keep event facts scannable and semantically represented as HTML.
- Test narrow mobile widths, landscape phones, tablet and desktop. Prevent horizontal overflow and clipped text.

## Accessibility
- Use semantic landmarks, one primary `h1`, descriptive labels and keyboard-visible focus.
- Maintain readable contrast and comfortable tap targets (minimum 44px target where practical).
- Respect `prefers-reduced-motion`; provide a useful static experience.
- Never communicate essential event information only through the video or an image.
- Keep loading and media failures understandable without trapping the user.

## QA checklist
- [ ] 320px width without horizontal scrolling.
- [ ] 360–430px mobile with event details readable.
- [ ] Desktop 1280px+ composition balanced.
- [ ] Keyboard can activate replay; focus is visible.
- [ ] Reduced-motion preference removes scroll-controlled animation.
- [ ] Text remains legible over every frame of the media.
- [ ] No console errors, missing assets or broken navigation.
