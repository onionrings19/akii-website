# Akii’s invitation

The dedication invitation for Akira Elise. It uses the same core stack as the Mars wedding project: React 19, Vite 7, Tailwind CSS 4, and Motion 12. The high-resolution artwork in `public/layout` comes from the Canva invitation export. Artwork and editable text are positioned by the layouts in `src/art-layout.json` and `src/text-layout.json`.

## Development

Use Node 22 or later. Run `npm ci`, then `npm run dev` for local development or `npm run build` for a production build in `dist/`. A Vercel deployment uses the Vite preset and serves `api/rsvp.js` as a function.

## Receive RSVPs

1. Create a private Google Sheet for this invitation. In its first tab, use `code`, `name`, `attending`, `contact`, `notes`, and `responded_at` for the first six headers.
2. In **Extensions → Apps Script**, paste [Code.gs](apps-script/Code.gs), then run `setupRsvp`. The script generates a secret under **Project Settings → Script properties**.
3. Deploy the script as a web app that executes **as you** with access set to **Anyone**. The endpoint checks the shared secret before writing anything to the private spreadsheet.
4. In the Akii Vercel project, add `RSVP_SCRIPT_URL` (the deployed web app URL) and `RSVP_SCRIPT_SECRET` (the generated secret) as server-side environment variables. Redeploy and verify both attendance choices with test responses.

Vite’s development server previews the invitation interface. Use `vercel dev` with the RSVP environment variables to test real submissions locally.

When the Apps Script changes, edit the existing web app deployment and select **New version** so the configured URL keeps pointing to the current code. The web app recognizes retries by response code and blocks repeat responses that use the same name and contact details.
