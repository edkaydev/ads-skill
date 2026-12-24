# Static ads — posters, cards, carousels

A static ad is a video frame that has to win without motion. Same spine, one frame:
**hook → product/proof → CTA + logo lockup**. Same palette, type, logo and truth rules
as `brand.md` and `facts.md`.

## 1. Start from the starter

`assets/starter/soko-static-ad.html` is a self-contained, token-driven template
(1080×1350 by default) with two variants built in via a `data-variant` attribute on
`<body>`: `statement` (dark, type-led hook) and `product` (product photo + price +
Order-on-WhatsApp CTA). It references the local mark through `./soko-mark.png`.

```bash
cp <skill>/assets/starter/soko-static-ad.html  ./deliverables/<campaign>/
cp <skill>/assets/soko-mark.png                ./deliverables/<campaign>/soko-mark.png
# edit copy, set data-variant="statement" or "product" on <body>, then render at exact
# pixel size with headless Chrome (use the Chrome/Chromium binary for your OS; on
# Linux it is often `google-chrome` or `chromium`, on Windows chrome.exe):
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu \
  --hide-scrollbars --force-device-scale-factor=1 --window-size=1080,1350 \
  --virtual-time-budget=6000 --user-data-dir="$PWD/.chrome-shot" \
  --screenshot="$PWD/deliverables/<campaign>/soko-trial-hook-1080x1350.png" \
  "file://$PWD/deliverables/<campaign>/soko-static-ad.html"
```

- `--virtual-time-budget=6000` gives the Google Fonts time to load before the
  screenshot. `--user-data-dir` gives each run a fresh profile so a Chrome window
  already open on your machine doesn't swallow the command.
- Other canvases: change `--window-size` and the `width/height` on `.ad` (the starter
  uses fixed px matching the window). For 1080×1920, set the window to `1080,1920`.
- Open the PNG at 100% and check it before delivery. (Screenshots clip if the window
  is smaller than the ad, and a missing `./soko-mark.png` or missing fonts are
  obvious in the result — fix and re-shoot.)
- To check whether the image file (`./product.jpg`) loaded, look at the shot: the
  placeholder text only shows when the image is missing.

Alternative: render the same layout as a Remotion `<Still>` in the video project
(`npx remotion still src/index.ts SokoStaticSquare out/poster.png`) — good when the
static should match a video frame exactly.

## 2. Layout system (grid for every format)

| Zone | Position (1080×1350) | Content |
|---|---|---|
| Top bar | 64 px margins, top 56–110 px | mark + `Soko` wordmark left (platform ads); shop name (seller ads); optional zone label right ("FASHION · UGX") |
| Hook | top ~22–42% | eyebrow (muted, tracked, uppercase) + headline in Montserrat 800, 92–124 px, one lime accent word/phrase, ≤ 6 words |
| Hero | middle 35–40% | product cutout / phone UI card / theme stack / chat bubbles |
| Proof strip | below hero | one concrete line or pill: `0% COMMISSION`, `2 MONTHS FREE`, `UGX 35,000`, `Order on WhatsApp` |
| CTA zone | bottom 12–16%, inside bottom margin | lime pill CTA + URL; tagline in muted below (platform) |
| Footer | bottom edge, small | `getsoko.co` or shop link; `Powered by Soko` optional for seller ads |

- Safe zones for 9:16 story statics: keep text/logo clear of the top 250 px and
  bottom 320 px (platform UI).
- Contrast is non-negotiable: white on `bg`/`panel`; ink on `paper`; lime only as
  pill background with ink text, or as large display text on dark (≥ 3:1 at 60 px+).
- One lime element per card (accent word OR CTA pill OR price — pick the priority;
  usually CTA pill + accent word, price in white).
- Backgrounds: radial gradient glow (`#1d3319`/`#16241a` → `#0b100c`) + a faint
  dot-grid or diagonal texture at ≤ 6% opacity; light cards use `paper #f5f1ea` with
  ink type and a lime pill.

## 3. The four card types (mix them in a set)

1. **Statement / pain card** — big hook type on dark, chat bubbles or one icon
   supporting; e.g. `STOP SAYING "INBOX FOR PRICE."` + small `Your own shop fixes that.`
2. **Product card** — cutout product (or square photo for seller ads) on a glowing
   field, product name, big price, lime `Order on WhatsApp` pill, shop link. Seller
   brand colours may replace the dark field if supplied.
3. **Proof / feature card** — one fact per card: `0% COMMISSION`, `2 MONTHS FREE`,
   `YOUR THEME, YOUR TRADE` with a theme preview; big number in lime, one line of
   support copy, logo top, URL bottom.
4. **CTA / lockup card** — mark + `Soko` wordmark centred, lime `Start Selling`
   pill, `getsoko.co`, tagline. Use as the last carousel slide and as the end card.

## 4. Carousels (3–5 slides)

- Slide 1 = hook (statement card) — most people only see this one; it must stand alone.
- Slides 2–4 = one proof each (product/price, feature fact, theme or order moment),
  numbered subtly if it helps (`01 —`, `02 —`).
- Last slide = CTA/lockup.
- Keep one constant anchor across slides (the top bar with the mark, or the lime
  accent) so the set reads as one campaign. Vary the layout rhythm (type-led →
  product-led → proof-led → lockup).

## 5. Selling-as-image copy checklist

- Headline ≤ 6 words, support ≤ 10 words, CTA ≤ 4 words, URL exact.
- Spell-check names, prices, currency, phone numbers; one currency format per card
  (`UGX 35,000`).
- Logo: official mark only, clear space, never stretched or recoloured.
- No emojis, no sparkles/stars, no invented badges ("#1", "Best in town"), no fake
  timers, no "SALE" unless the seller's real promo is supplied.
- Every card carries a CTA or URL (even slide 2 of a carousel can carry a small
  `getsoko.co`).
- Alt text for every published image: one sentence describing the card + offer + CTA.

## 6. File checklist

- PNG at exact pixel size (JPG q ≥ 85 for photographic cards), sRGB.
- Named per `ad-formats.md` §4.
- Checked at 100%: no clipped text, no overflowing price, logo crisp, margins held,
  contrast holds, link exactly as supplied.
