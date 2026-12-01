# WedAura – AI Wedding Invitation Studio

## Run locally
1. Install Node 18+.
2. `npm install`
3. `cp .env.example .env` and put your OpenAI key in `OPENAI_API_KEY`.
4. `npm start` → open http://localhost:3000
(Without a key the app still works using the built-in fallback backgrounds.)

## Configure the AI API
`api/generate.js` calls the OpenAI Images API (`gpt-image-1`). To use another provider
(Stability, Replicate, etc.) change the fetch call there; keep the response `{ image: <url or data URI> }`.
The key lives only in the server environment, never in frontend code.

## Deploy to Vercel
1. Push this folder to GitHub.
2. In Vercel: New Project → import the repo (framework: Other).
3. Settings → Environment Variables → add `OPENAI_API_KEY`.
4. Deploy. `public/` is served statically and `api/generate.js` becomes `/api/generate`.

## Configure Google Sign-In (optional)
Set `GOOGLE_CLIENT_ID` in `.env` (or Vercel Environment Variables) to enable live Google Identity Services OAuth.
Without `GOOGLE_CLIENT_ID`, WedAura provides a built-in local Google Sign-In preview flow so users can explore samples and test unlocking the studio right away.

## Structure
public/index.html · style.css · app.js (UI, templates, editor, export) · api/generate.js · api/config.js · server.js
