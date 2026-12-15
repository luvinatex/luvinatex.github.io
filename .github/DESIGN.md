# LUVINA site look (fixed rules)

Every page loads `/brand.css` and `/brand.js` last, so new pages match. Add both lines before `</head>` on any new page. When you change brand.css or brand.js, raise the `?v=` number on every page so phones load the new copy.

- **Colours:** warm off-white background `#FDFBF8`, dark brown ink `#3D3330`, soft text `#6E6058`, lines `#EAE0D7`, one champagne accent `#B89C80` (deeper `#8A6C50` on buttons). No burgundy, no pink, no orange, no loud colours.
- **Type:** Arabic is Alexandria only. English is Inter only. No Amiri, no Bodoni, no system default as a display face. The LUVINA wordmark is Inter 300, letter-spacing .16em, ink colour.
- **First screen:** headline at the reading start (right in Arabic, left in English). The hero picture or video stays real tulle; a silent 5 to 8 second tulle loop replaces the picture when one is ready.
- **Direction (15 Dec 2026, from all his reference videos):** editorial atelier. A barely-there canvas, big light headings at the reading start, real tulle pictures shown large, facts as small technical "blueprint" labels, a human touch (paper grain, tactile buttons).
- **Motion:** one scroll story on the first screen: the picture opens from a framed card to full width and a drawn tulle net ripples with the scroll (`brand.js`). Product pictures open like a curtain once as they come into view. Sections may fade in once. No looping animations. Everything stops for prefers-reduced-motion.
- **Touch:** buttons are matte with a soft shadow, press in slightly on tap, and show one soft champagne ripple where the finger lands. A faint paper grain sits over every page (opacity .035). No glass, no particles, no pixel effects.
- **Layout:** section heads at the reading start with a small English kicker and a thin line. Tulle kinds are editorial rows (big picture, quiet text, facts as outlined labels), alternating sides on desktop. Lists with thin lines instead of rows of three cards. Buttons lift 2px on hover. Lots of white space.
- **Content:** no prices or calculators. Write "تل كورساجات". Real photos only; never redraw a real product photo with AI.
- **English pages:** edit the files under `/en/` by hand; don't run `build-en.py` over them.
