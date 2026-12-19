# EasePath PWA

This package turns the supplied EasePath `app.js` prototype into an installable Progressive Web App.

## Files
- `index.html` — page shell, PWA metadata and install prompt
- `app.js` — your original app logic
- `manifest.webmanifest` — install name, display mode, colors and icons
- `service-worker.js` — caches the app shell for offline opening
- `icons/` — Android/PWA app icons

## Run locally
A PWA must be served from `localhost` or a secure HTTPS website; opening `index.html` directly as a `file://` page will not enable installation or service workers.

If Python is installed, open a terminal in this folder and run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000` in a supported browser.

## Publish and install on Android
1. Upload the complete contents of this folder to a static host that serves HTTPS (for example, GitHub Pages, Netlify or Cloudflare Pages).
2. Open the HTTPS website in Chrome on Android.
3. Use Chrome's **Install app** / **Add to Home screen** option. The in-page install prompt may also appear when Chrome considers the app installable.

## Important notes
- Money entries and bill reminders remain in browser local storage on that device. They are not synced or backed up to an account.
- The service worker caches the app shell. External government websites and Google Maps searches still need an internet connection.
- Location access requires user permission and a secure context (HTTPS or localhost).
- This is a front-end prototype, not a bank-connected finance service. Verify support-program eligibility and details on official portals.
