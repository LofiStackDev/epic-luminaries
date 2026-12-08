# Epic Luminaries — design system

Research-led direction for the v2 site. Two art directions share one codebase.

## Brand facts used (from the current site, About and Help pages)
- 45 Luminaries (saints, scientists, poets, leaders) across 2,500 years, by voice or text.
- Plans: Explorer (free), Seeker $4.99, Scholar $14.99, Sage $29.99, Founding Seeker $99 once; yearly saves 20%.
- Voice calls: Scholar 30 min, Sage 120 min. 7 languages with Seeker.
- Memorial Corner: photo, memories, optional voice recordings; private, encrypted, deletable.
- Principles: every faith equally, a guide not an authority, private by default, free to begin.
- App: epic-luminaries.asktechguy.com. Made by LofiStack.
Nothing else is claimed: no testimonials, statistics, logos or integrations exist, so none are shown.

## Moodboard (sources actually reviewed)
| Reference | What we take |
|---|---|
| Codrops 3D audio visualizer (2025) | Fresnel rim + additive halo on a noise sphere |
| Codrops Magical Marbles | Faked volume: a glowing core inside a translucent shell |
| orbkit / ElevenLabs Orb (21st.dev) | Explicit idle / listening / thinking / speaking state API |
| three.js `unreal_bloom`, `webaudio_visualizer` | Bloom pipeline, radial frequency bars |
| Hubtown (Awwwards) | Glowing hero object revealed by the cursor |
| Cartier Watches & Wonders | Per-subject alcoves, Lenis + GSAP smoothness |
| Shopify Editions 2026 | Type and particles as one material |
| Aceternity Card Spotlight, Magic UI Animated Beam / Border Beam | Spotlight cards, beam connectors, tracing borders |
| Vapi, Retell, Murmur (earlier research) | Live demo inside the page, word-by-word captions |
Dribbble, Behance and Pinterest blocked automated access, so they are not cited.

## Colour
Gilded (default, `epic-luminaries.vercel.app`)
- Background `#05050A` with the brand's warm nebula gradient, surfaces `#0B0A10` / `#12111A`
- Accent gold `#D4A84B`, highlight `#F0D48A`, deep `#8A6A22`; cool counter-light `#8F7BFF` (3D only)
- Text `#F5F0E6`, secondary `#CFC6B4`, muted `#A1977F`, borders gold at 18% / 35%

Aurora (`epic-luminaries-aurora.vercel.app`)
- Background `#04050D` with a violet/blue nebula gradient, surfaces `#0A0C1A` / `#101329`
- Accent electric blue `#5B6CFF`, cyan `#3FE0FF`, violet `#B46CFF`; gold `#E2BE6A` kept for the logo only
- Text `#EEF1FF`, secondary `#C3C8E6`, muted `#8A90B5`, borders blue at 18% / 35%

## Type
- Display and UI: Space Grotesk 500/600, tight tracking (-0.035em on display).
- Editorial: Instrument Serif italic, swapped in for the emotional words of a headline and for quotes.
- Luminary names: Cinzel 600, tracked +0.06em. Never for paragraphs.
- Captions and HUD: JetBrains Mono 400, 11–12px, used for state and time readouts only.
Scale: display clamp(3rem, 7vw, 6.6rem) / 0.95; h2 clamp(2.2rem, 4.6vw, 4rem) / 1.02; body 17px / 1.6.

## 3D and motion
1. **Lumen core** (hero, final CTA): noise-displaced translucent shell, fresnel rim, volumetric core sprite, particle halo, expanding wave rings, radial frequency bars, Unreal bloom. Four states eased with exponential smoothing.
2. **Particle portrait** (live demo): each luminary rebuilt from ~24k particles; morphs between faces, scan band, voice ripple, thinking swirl.
3. **Pantheon ring**: CSS 3D carousel of holo cards, drag / keys / auto-drift.
4. **Signal flow**: SVG beams with travelling light through five stages, lit by scroll progress.
5. **Spotlight bento**: pointer-tracked light and tilt on capability cards.
Motion rules: one orchestrated hero entrance; scroll reveals only for section heads; Lenis smooth scroll; everything respects `prefers-reduced-motion`.

## Page structure
Hero (Lumen core) → values strip → live demo → how it works → capabilities → the Pantheon → a conversation → our principles → Memorial Corner → pricing → FAQ → final call → footer.
