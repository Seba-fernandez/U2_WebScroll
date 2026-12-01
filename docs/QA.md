# Production QA checklist

## Content and visual integrity
- Confirm date, venue, section and ticket count against the approved brief.
- Confirm video, poster and ticket reference are the intended source assets.
- Check that the video is centered and not unintentionally cropped at phone and desktop aspect ratios.

## Interaction
- Scroll down and up slowly and quickly; stop during an active seek; verify the video catches up to the latest scroll position.
- Activate replay by keyboard and touch.
- Test media loading failure: the final event information must remain available.
- Test reduced-motion mode: no scroll-scrubbed motion; reveal remains reachable.

## Technical
- Run `npm run check`.
- Confirm media metadata: H.264, 1280×720, 24fps, approximately 10 seconds.
- Confirm MP4 fast-start (`moov` atom before `mdat`).
- Verify no missing requests or console errors after production deployment.
