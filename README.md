# Exskcom Life Manager

Responsive local-first productivity PWA.

## Features
- Dashboard, weekly schedule and school timetable
- Tasks, missed-task rescheduling and project consistency logs
- Multiple social content account tracking
- Learning, business and research sections
- Editable food price book and weekly NGN 10,000 expense tracker
- Uyo and Oron saved places with Google Maps links
- Synthesized notification chime and browser notifications
- Offline app-shell caching

## Run
Serve over HTTPS (GitHub Pages is suitable) or localhost. Open in Chrome and use Install app / Add to Home screen.

## Limitations
- Password is a client-side convenience lock in app.js, not secure authentication. Anyone can inspect the source.
- Data is stored in this browser's localStorage and does not sync across devices. Export backups regularly.
- App shell can work offline after first successful visit/cache. Initial visit needs internet.
- Reminders are checked while the page is open. Reliable push notifications after Chrome is fully closed require push subscription and server-side push infrastructure.
- The notification chime is synthesized using Web Audio and needs a user gesture before audio can play.
- Wednesday CED 311 time is flagged for confirmation because the supplied timetable appears to show 9–11 PM.
- The six-hour sleep target is recorded as requested, but may not provide enough sleep.

## Deploy
Enable GitHub Pages for the main branch and root directory.
