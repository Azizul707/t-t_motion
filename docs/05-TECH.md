# Tech and deploy

## Stack
- Next.js (App Router), TypeScript, Tailwind CSS, `motion`. Use current stable versions.
- Static export only: `output: 'export'`, `images: { unoptimized: true }`.
- No API routes, server actions, database or private server secrets.
- Contact form posts to a public Google Apps Script Web App URL via `NEXT_PUBLIC_CONTACT_SHEET_URL` (script source in `google-apps-script/Code.gs`).

## Structure
```
app/            layout, 5 pages, not-found, sitemap.ts, robots.ts, icon.png
components/     Header, Footer, BottomBar, Reveal, VideoCard, PriceCard, Faq
lib/site.ts     name, SITE_URL, messenger, facebook, prices, samples
public/brand/   logo.png
public/videos/  perfume.mp4, jewellery.mp4, shoes.mp4
```
Keep links and prices only in `lib/site.ts`.

## SEO
- Title and description per page from 04-CONTENT.md. Open Graph tags.
- `sitemap.ts` and `robots.ts` need `export const dynamic = 'force-static'`.
- `SITE_URL` is a placeholder until the owner gives the domain.

## Videos
- MP4, H.264 video, AAC audio, 720x1280. Aim under 8 MB each.
- Each file must be under 25 MiB (Cloudflare limit).

## Deploy: Cloudflare Workers static assets
`wrangler.jsonc`:
```jsonc
{
  "name": "ttmotion",
  "compatibility_date": "2026-12-01",
  "assets": { "directory": "./out", "not_found_handling": "404-page" }
}
```
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Connect the GitHub repo in the Cloudflare dashboard for auto deploy.
- The owner does the Cloudflare and GitHub logins. Do not ask for passwords or tokens in chat.
- Check the current Cloudflare docs before deploy.

## Analytics
Cloudflare Web Analytics. Add it only when the owner gives the token.
