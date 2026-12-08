# Epic Luminaries — website

Marketing site for [Epic Luminaries](https://epic-luminaries.asktechguy.com/): voice and text conversations with 45 AI luminaries (Tagore, Einstein, the Buddha, Rumi and more), built from each person's life, writings and era. A LofiStack product.

Three art directions ship from this one codebase:

| Edition | Live URL | Look |
|---|---|---|
| Gilded | https://epic-luminaries.vercel.app | Brand gold leaf on midnight, warm nebula gradient |
| Aurora | https://epic-luminaries-aurora.vercel.app | Electric blue and violet on deep navy, cool nebula gradient |
| Gradient | https://epic-luminaries-gradient.vercel.app | Gilded content on a dark living gradient in the logo colours (gold, bronze, umber on black), no starfield |

The edition is picked at runtime from the hostname (`aurora` or `gradient` in the host), or forced with `?theme=gilded` / `?theme=aurora` / `?theme=gradient`. See [DESIGN.md](DESIGN.md) for the research, tokens and motion system.

## What's inside

- **Lumen core** (`src/three/LumenOrb.tsx`): the hero voice entity in three.js. A noise-displaced translucent shell with a fresnel rim, a volumetric core, a particle halo, wave rings, radial frequency bars and Unreal bloom. It eases between idle, listening, thinking and speaking.
- **Particle portrait** (`src/three/HoloPortrait.tsx`): each luminary is rebuilt from about 24k particles that morph between faces, with a scan band, a voice ripple and a thinking swirl. It powers the live demo.
- **Voice engine** (`src/voice.ts`): browser speech synthesis with word-by-word captions, plus an optional microphone level (asked for only after an explicit click and explanation). A shared level signal drives every visual.
- **Pantheon** (`src/components/Pantheon.tsx`): a 3D CSS carousel you can drag, use with the keyboard, or leave to drift.
- Sections: hero, values, live demo, how it works (scroll-lit), capabilities (spotlight bento), Pantheon, conversation, principles, Memorial Corner, pricing, FAQ, final call, footer.

All business facts (plans, prices, features, FAQ, links) come from the current Epic Luminaries site, About page and Help page. The demo and conversation answers are clearly labelled written samples, not live AI output.

## Develop

```bash
npm install
npm run dev
```

Open http://localhost:5173, or http://localhost:5173/?theme=aurora for the Aurora edition.

## Build

```bash
npm run build
npm run preview
```

Stack: Vite, React 19, TypeScript, three.js (lazy-loaded chunk), Motion, Lenis.

## Deploy (Vercel)

Both editions are Vercel projects connected to this repository's `main` branch, with framework preset **Vite**, build command `npm run build`, output `dist`. No environment variables are needed. Every push to `main` redeploys both.

- Project `epic-luminaries` serves the Gilded edition.
- Project `epic-luminaries-aurora` serves the Aurora edition (its hostname switches the theme).
- Project `epic-luminaries-gradient` serves the Gradient edition.
