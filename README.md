# Exskcom Life Manager

A dark cyber-brutalist, local-first personal productivity PWA for school, projects, content, business learning, money, wellbeing and daily routines.

## Included
- Password convenience gate (client-side only; not secure authentication).
- Weekly timetable, custom time blocks and task due dates/times.
- Fixed school, choir and church commitments from the supplied timetable.
- Missed-task suggestions that require approval before moving.
- Project consistency logs and a multi-project portfolio.
- Five starter niche accounts, additional account creation and content/posting logs.
- A shared content sprint of 2 or 2½ hours across selected accounts, with a chosen start time and day; niche focus can be selected per planned day.
- Business action board for digital products, affiliate marketing, dropshipping, opportunity research and Exskcom Store.
- Learning practice logs for forex, surveys, English, technical skills and business.
- Research notes for problems and opportunities.
- Editable foodstuff price book and a ₦10,000 weekly food-spend tracker.
- Uyo and Oron saved places with coordinate pins on an OpenStreetMap map and Google Maps route links.
- Daily life checklist for meals, rest, friends and preparation.
- Synthesized Exskcom notification chime and browser notifications.
- Offline app-shell caching after the first successful online visit.

## Install
Deploy through GitHub Pages or another HTTPS static host. Open the site in Chrome and choose **Install app** / **Add to Home screen**. Visit once while online so the app shell can be cached.

## Important limitations
- The password is stored in client-side JavaScript. It is a convenience gate only; anyone who can inspect the code can discover it. Do not use this for sensitive information.
- All personal data is stored in that browser's local storage. It does not sync across phones or browsers. Use Export backup regularly.
- The app shell and cached files can open offline after a successful online visit. Maps, remote fonts and other external services still need internet.
- Reminders are generated while the app page is running. Chrome may show notifications while the page is backgrounded, but mobile operating systems can suspend or stop the page. A service-worker push receiver is included, but guaranteed push notifications when Chrome is fully closed still require a push subscription and a server-side push sender. A static GitHub Pages site cannot provide that by itself.
- The synthesized sound requires a user gesture to unlock audio and may be muted by device settings.
- The school timetable image appeared to show CED 311 at 9–11 PM; this entry is left out of the fixed schedule pending confirmation. Wednesday CED 316 is set to 9–11:30 AM as separately specified.
- Six hours of sleep may be insufficient, especially for a young person. Treat the sleep target as a reminder, not a health recommendation.

## Data backup
Use Settings → Export backup to download a JSON copy of local data. Keep a copy somewhere safe before clearing browser data or changing devices.
