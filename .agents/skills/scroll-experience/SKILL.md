---
name: scroll-experience
description: Engineering rules for scroll-driven video and motion on this cinematic microsite.
---
# Scroll experience playbook

## Motion model
- Treat scroll progress as a normalized value from 0 to 1 over the story section's scroll distance.
- Map progress to the video duration, clamped before the final frame to avoid end-of-stream seek errors.
- Read layout once per update and schedule visual writes through `requestAnimationFrame`.
- Use passive scroll listeners. Do not run timers or continuous animation loops when the user is idle.
- Throttle seeking to the source cadence (24fps here), avoid assigning `currentTime` while `video.seeking`, and resume after `seeked`.

## Media resilience
- Keep the poster as a meaningful visual fallback.
- Keep the reveal content in HTML and available if media fails.
- Do not autoplay audio. Use muted, inline playback behavior only.
- Verify H.264 MP4 metadata, duration, dimensions and fast-start `moov` placement.
- Test seek responsiveness on real mobile hardware; desktop emulation is not sufficient.

## Performance and accessibility
- Avoid layout thrashing, forced synchronous style reads after writes and unnecessary libraries.
- Respect `prefers-reduced-motion` by presenting a static poster state and making the reveal immediately reachable.
- Test fast scroll, reverse scroll, scroll-stop during an active seek, browser resize and tab visibility changes.
- Never claim buttery-smooth behavior without testing on target devices.
