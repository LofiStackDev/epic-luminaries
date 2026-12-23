# Handoff: Epic Luminaries website

Everything the new owner needs to host and maintain this site. It is live at https://www.epicluminaries.online (the **Gilded** edition; `epicluminaries.online` redirects there), Vercel project `epicluminaries` in the Lofistack team.

## 1. What this is

A single-page marketing site for Epic Luminaries (a LofiStack product): voice and text conversations with 45 AI luminaries. Static front end only: no backend, no database, no environment variables, no API keys.

- **Stack:** Vite, React 19, TypeScript, three.js (loaded lazily), Motion, Lenis.
- **Build:** `npm install`, then `npm run build`. The output goes to `dist/`.
- **Node:** 20 or newer.

## 2. Host it on Vercel (about 5 minutes)

1. In Vercel: **Add New, then Project**, and import this repository.
2. **Framework preset:** Vite. It's detected from `vercel.json`. Build command `npm run build`, output directory `dist`.
3. No environment variables are needed. Click **Deploy**.
4. Optional: add a custom domain under **Project, Settings, Domains**.

After that, every push to `main` redeploys.

### Which edition appears

The codebase holds three looks. The **hostname** picks one:

| Hostname contains | Edition |
|---|---|
| anything else (default) | **Gilded**: brand gold on midnight with a starfield |
| `aurora` | Aurora: blue and violet |
| `gradient` | Gradient: dark gold gradient, no stars |

So a normal domain such as `www.epicluminaries.online` shows **Gilded**. To preview another look on any deployment, add `?theme=aurora` or `?theme=gradient` to the URL. The selection logic lives in `src/theme.ts` and in the inline script at the top of `index.html`.

## 3. The domain

If the domain ever changes, replace `https://www.epicluminaries.online` in these places:
- `index.html`: the `canonical` link, `og:url`, and the JSON-LD `url`
- `public/sitemap.xml`
- `public/robots.txt` (the sitemap line)

## 4. Where things are

| Area | File |
|---|---|
| All copy, plans, FAQ, links, sample answers | `src/data.ts` |
| The 45-luminary roster (names, titles, tiers, categories, portraits) | `src/roster.ts` |
| Hero 3D voice core | `src/three/LumenOrb.tsx` |
| Live-demo particle portrait | `src/three/HoloPortrait.tsx` |
| Voice engine (speech, captions, microphone) | `src/voice.ts` |
| Loader screen | inline in `index.html` (plus `src/boot.ts`) |
| Gilded footer | `src/components/FooterGilded.tsx` |
| Pantheon ring and luminary card | `src/components/Pantheon.tsx`, `src/components/Dossier.tsx` |
| Design tokens for every edition | top of `src/styles.css` |

Portrait images and the logo load from the existing Cloudinary account (`res.cloudinary.com/dqomhqbxu`). App links point to `epic-luminaries.asktechguy.com` (see `LINKS` in `src/data.ts`).

## 5. Things to check before launch

- **The app is currently unavailable.** Every "Start free", "Sign in" and plan button links to `epic-luminaries.asktechguy.com`. On 2026-12-23 that address returned HTTP 402 ("currently unavailable", Base44). Restore the app, or change `LINKS` in `src/data.ts`.
- **Lifespan dates.** The luminary card's timeline uses standard historical dates for the 12 featured luminaries (`LIFESPAN` in `src/data.ts`). These dates aren't on the company site, so confirm you're happy with them.
- **Sample content.** The live demo answers, the Rumi conversation and "Nani's Corner" are written samples, and the page labels them as such. The demo voice is the visitor's built-in browser voice, not the real luminary voices.
- **"Powered by LofiStack"** appears in the footer and links to https://lofistack.com/.

## 6. Local development

```bash
npm install
npm run dev
```

Then open http://localhost:5173. Add `?theme=aurora` or `?theme=gradient` to preview the other editions.
