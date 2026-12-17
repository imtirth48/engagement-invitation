# Tirth & Krisha — Engagement Invitation

## Run locally
1. Install Node.js LTS.
2. Run `npm install`.
3. Set an admin key before starting the server:
   - Windows PowerShell: `$env:ADMIN_KEY="choose-a-private-key"`
   - macOS/Linux: `export ADMIN_KEY="choose-a-private-key"`
4. Start the backend in one terminal: `npm run server`
5. Start the frontend in another terminal: `npm run dev`
6. Open the Vite URL shown in the terminal (usually http://localhost:5173).

The advice form saves messages in the local SQLite database file `rsvp.db`.
Open `/admin` on the same site to enter your admin key and read submitted advice.
The private API is `GET /api/advice` with the `x-admin-key: YOUR_ADMIN_KEY` request header.

## Production deployment
Deploy the Node/Express app to a Node host such as Render or Railway. Set `ADMIN_KEY` as a private environment variable and use `npm install && npm run build` as the build command and `npm run server` as the start command. Keep a persistent disk mounted for `rsvp.db`; otherwise SQLite data can be lost when the host replaces the instance. Netlify static hosting alone will not run this SQL backend.

## Music
The header music player uses the user-supplied instrumental MP3 at `public/music/friends-theme-instrumental.mp3`. Guests use one header button to play or pause the track directly; no popover or browser audio controls are shown. The track loops while playing. The audio file is served locally by the website; no external music embed is required.

## Browser and header branding
The browser tab title is **TK — Surprise**. The custom TK monogram is supplied as `public/favicon.svg`, with PNG and ICO fallbacks. The page header displays the TK mark and **TK — Surprise** wordmark.
