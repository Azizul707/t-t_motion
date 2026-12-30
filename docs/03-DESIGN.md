# Design, motion and mobile

## Look
Dark, clean, premium. Gold is an accent, not a fill for large areas.

## Colors
| Token | Value | Use |
|---|---|---|
| bg | #060606 | page background (matches logo) |
| surface | #121211 | cards |
| border | #2A261D | card borders |
| gold | #E6C272 | links, icons, highlights |
| gold-gradient | linear-gradient(135deg,#B48B42,#FAE596,#B48B42) | primary button, short headline words |
| text | #F5F1E8 | main text |
| muted | #B8B2A6 | secondary text |

Text on a gold button is #060606.

## Background texture
- Base color stays `#060606`.
- Soft gold radial glows (`rgba(230,194,114,0.05` to `0.09)`): one top right behind the hero (`0.085`), one lower left (`0.065`), and one lower right (`0.06`).
- Very fine inline SVG noise film grain (`opacity: 0.035`, `180px` tile, seamless stitch).
- CSS only on `body::before` and `body::after` with `position: absolute; inset: 0; z-index: -1; pointer-events: none;` inside `body` (`position: relative; isolation: isolate;`).
- No image files, no new packages, no animation on the background, and no `background-attachment: fixed`.
- Cards (`#121211`) and videos remain solid above the texture.

## Type
Manrope through `next/font`. H1 36px mobile, 60px desktop. Body 16px minimum, line height 1.6.

## Layout
- Max width 1140px. Side padding 20px mobile, 32px desktop.
- Section spacing 64px mobile, 112px desktop.
- Card radius 16px. Buttons are pill shaped.

## Logo
`public/brand/logo.png` (transparent). `app/icon.png` is the favicon. Do not recolor, stretch or redraw the logo.

## Video cards
- 9:16 ratio, `object-fit: cover`, reserved space so the page does not jump.
- "SAMPLE" badge top left. "Not client work" below the card.
- Hero video: autoplay, muted, loop, playsInline, with a sound toggle.
- Other videos: tap to play with controls. Only one plays at a time. `preload="metadata"`, src ends with `#t=0.1` so a first frame shows.
- If a video file is missing at build time, show a styled "Sample coming soon" box.

## Animation (smooth, not heavy)
Use the `motion` package.
- Section reveal: fade + move up 24px, 0.5s, ease-out, once.
- Cards in a group: 0.08s stagger.
- Hero: headline, text, buttons appear one after another. Total under 1s.
- Buttons and cards: small hover lift (desktop) and press scale 0.98 (mobile).
- Mobile menu and FAQ: smooth open and close.
- One slow gold shine on the primary hero button is allowed.
- Animate only `transform` and `opacity` (FAQ height is the exception).
- Respect `prefers-reduced-motion`: no movement, no autoplay, no shine.
- No parallax, scroll hijacking, custom cursor, loading screen or particles.
- Content must be readable if JavaScript fails.

## Mobile and access
- No horizontal scroll at 360px.
- Tap targets at least 44px. Use `env(safe-area-inset-bottom)` for the bottom bar.
- Price cards and videos stack in one column.
- Keyboard focus is visible. Images have alt text. Good contrast.
