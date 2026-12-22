# LUVINA site look (fixed rules)

Quiet luxury, approved and published on 22 Dec 2026. It replaces the earlier "editorial atelier" direction.

Every public page loads `/lv/site.css` and `/lv/site.js`. One language per file: Arabic at the root, English under `/en/`. When you change either file, raise its `?v=` number on every page so phones load the new copy. `order.html` and the `/start/` pages still load `/brand.css`; the `<style id="lv-ql">` block at the end of their `<head>` brings them to this look, so keep it last.

- **Colours:** white `#FFFFFF` background, black `#000000` text and buttons, light grey lines. Champagne `#A1845F` on white (`#C9B091` on black) for the line WHERE COUTURE BEGINS only. No other colours, no gradients, no shadows, no burgundy, no pink. Fabric photos and colour swatches are the only colour on a page.
- **Type:** Arabic is IBM Plex Sans Arabic. English headings are Cormorant Garamond, English text is Inter. Never the system default Arabic font. The LUVINA wordmark is never typed or redrawn: use the approved files in `/logo/`. No "LV" monogram.
- **Top of page:** one thin black bar with a single line, then the header: logo, menu in the centre in small widely spaced letters, WhatsApp and Call buttons. It mirrors for Arabic.
- **First screen:** a large centred title, one short line saying what it is and who it is for, and the two buttons, all visible without scrolling on a phone.
- **Grids:** products, colours and lace designs are large photos, 3 per row on desktop and 2 on mobile. The four fabrics (corsage, stretch, ombré, French lace) always appear together as equal cards (`.grid.four`), never one of them as a text line. The photo fills the card: no frame, no shadow. Under it the name and one small line, and "Order on WhatsApp" where a shop would show a price. A thin filter bar sits above the grid (type, colour, use).
- **Buttons:** rectangles with sharp corners, black on white or white on black.
- **Motion:** the photo scales slightly on hover. No sliders, no looping animation, no pop-ups.
- **Buying path:** every WhatsApp button links straight to `wa.me/201270455444` with a message in the page's language that names the product (and the colour or use when chosen). Call buttons use `tel:+201270455444`. No detour through `/start/`.
- **Content:** no prices, discount tiers, calculators or shipping costs. No reviews or testimonials. Write "تل كورساجات", never "تل عادي"; never promise volume. "Swiss Made · Since 2001" belongs to the Swiss brand, not Luvina Egypt. Luvina Cristal is not announced. The distributors list, phone numbers and addresses stay word for word. Real photos only; never draw a product with AI. One exception, chosen by the owner on 23 Dec 2026: the three tulle cards on the home and colours pages use his earlier dress renders (`/corsage-tulle/card.jpg`, `/stretch-tulle/stretch-nude.jpg`, `/ombre/card.jpg`), not fabric close-ups. Never describe them as real fabric photos.
- **English pages:** every link on an English page goes to an English page. Edit the files under `/en/` by hand; don't run `build-en.py` over them.
- **Not part of the public site:** `/invoices/`, `/team/` and `/erp/` live on the same domain and are left alone.
