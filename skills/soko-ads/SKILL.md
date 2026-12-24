---
name: soko-ads
description: Make ads for Soko (getsoko.co) and Soko seller shops (sokoshops.co) — short vertical videos for TikTok/Reels/Shorts, static posters and carousels, and ad copy, captions and hashtags for Meta, TikTok, Google, X and WhatsApp. Use whenever the Soko team or a Soko seller asks for an ad, promo, creative, video ad, poster, flyer, carousel, caption pack, campaign, product post or "something to post" for a shop. Covers both platform ads (get sellers to open a Soko shop) and shop ads (get buyers to order a seller's product on WhatsApp). Trigger even if "Soko" isn't named when the work is an ad for a sokoshops.co shop, getsoko.co, "Start Selling", or one of Soko's storefront themes.
license: MIT
metadata:
  author: edkaydev
  version: "1.0.0"
  homepage: https://github.com/edkaydev/ads-skill
---

# Soko Ads

Turn a short request — "make an ad for my shop", "we need a TikTok for the 2-month trial", "write captions for this product" — into finished, on-brand ads the Soko team or a seller can publish: a rendered video, static images, and a copy pack.

The workflow is: **pick the mode → get the facts straight → write the beat sheet → produce with the starters → verify → deliver.**

## Rule zero: the truth comes from the brief or the facts file

- Prices, plan limits, trial length, features, offers, statistics, testimonials, stock counts, delivery times and dates may come only from (a) the user's brief or (b) `references/facts.md`.
- `facts.md` was verified against getsoko.co on 2026-12-25. If it is older than ~30 days, or the brief contradicts it, re-check getsoko.co (home and pricing pages) before putting anything in an ad and say what you checked.
- Never invent numbers, "thousands of sellers", star ratings, reviews, countdowns or scarcity that isn't real, competitor claims, or guarantees. Made-up proof is the fastest way to lose a seller's trust — and it is illegal in most markets.
- Seller shop ads use the seller's own products, prices and claims. If the seller didn't supply them, ask, or use clearly marked placeholders and list them in the delivery note.

## Soko in one breath

- Soko (getsoko.co) gives a seller anywhere a themed online storefront at `<shop>.sokoshops.co` (or a custom domain on Pro) in minutes, no code. Orders arrive as a ready-written message on the seller's **WhatsApp**. There is no card checkout on the storefront — buyer and seller agree on payment themselves.
- Two plans: **Starter** (25 products) and **Pro** (80 products, variants, discounts/promo codes, custom domain and more). Every new account starts with a **2-month free trial**, no activation fee, and Soko takes **0% of sales**.
- **Platform ads** are aimed at sellers: CTA `Start Selling` → `getsoko.co`. **Seller shop ads** are aimed at buyers: CTA `Order on WhatsApp` → the shop link.
- Tagline: **Sell Without the Chaos**. Full, sourced facts: `references/facts.md`.

## Non-negotiables

- **Logo:** the official mark only, from `assets/soko-mark.png` (copy it into the project) — never redrawn, recoloured, stretched, rotated or cropped. Pair it with the word "Soko" in Pacifico as in the lockup, with clear space around it.
- **Palette:** dark green field `#0b100c`, one lime accent `#a3e635`, off-white `#f7f9f4`. Tokens live in `assets/brand-tokens.json` and `references/brand.md`. One accent word per headline.
- **No emojis in any video frame, caption bar or on-screen copy** — they render inconsistently and read as unprofessional. Use inline SVG icons or type.
- **No decorative sparkles or stars anywhere** (Soko founder rule).
- **Fonts only from families loaded in code** (Inter, Montserrat, Pacifico — or a supplied brand font loaded through `@remotion/fonts`). Never rely on a system font being installed on the render machine.
- **Assets must be owned, supplied or properly licensed**; record source and licence in `CREDITS.md`. Never hotlink or drop random copyrighted media into an ad.
- **Every video ends on a real lockup** with the CTA and URL held long enough to read (≥ 1.5 s).

## Workflow

### 1. Intake — five questions, answered or defaulted

| Thing | Default if unstated |
|---|---|
| Who is the ad for? | Soko platform (sellers) — unless the request names a shop, product or price |
| Mode | Platform campaign if it mentions Soko, getsoko, the trial, sellers; Shop ad if it names a shop, product, price or sokoshops.co link |
| Channel / format | 15 s vertical video 1080×1920, 30 fps + a matching static + a copy pack |
| Objective / CTA | Platform: `Start Selling` → getsoko.co · Shop: `Order on WhatsApp` → shop link |
| Facts & assets | From the brief or the shop page; missing product photo → clean labelled placeholder + note |

Don't interrogate. Make sensible defaults and state them in a one-line creative direction ("15 s vertical for TikTok: WhatsApp chaos → Soko store → order arrives → Start Selling; lime-on-dark, Montserrat, 120 BPM bed"). Ask only when a blocking fact is missing: a real price, a real offer, a required logo, or an exact claim.

### 2. Choose the deliverable

- "video", "Reel", "TikTok", "ad", "promo" → video (plus the copy pack by default).
- "poster", "image", "flyer", "carousel", "static" → static set (plus copy).
- "caption", "copy", "post text" → copy pack only.
- "campaign", "launch", "ads" → the full set: one video in two ratios (9:16 + 1:1 or 16:9), 2–3 statics, and a copy pack for the main channels.

### 3. Write the ad before producing it

Read `references/story-playbook.md` and sketch the beat sheet: timecodes, on-screen copy, voiceover line, visual, transition, sound. Read `references/copywriting.md` for the copy pack. Show the beat sheet in one compact block, then build without waiting unless the user asked for a script-only pass.

- Hook in the first 2 seconds: a pain in the customer's own words, a bold claim grounded in a fact, or a product hero.
- One message per scene; ≤ 3 words per second of on-screen copy; one accent word.
- End on the CTA with a readable hold.

### 4. Produce

**Video** → read `references/motion-system.md` and `references/video-production.md`.

- Start from `assets/starter/SokoAdTemplate.tsx`: a format-agnostic 15 s composition (9:16, 1:1, 16:9 from one file) with the Soko lockup and the five-beat structure. Copy it into a Remotion project (`src/ads/SokoAdTemplate.tsx`), edit the `COPY`, `COLORS`, `PRODUCTS` and scene constants, and add assets under `public/assets/`.
- Keep animation deterministic and frame-based (`useCurrentFrame`, `interpolate`, `spring`, `Sequence`, `TransitionSeries`). No `Date.now`, no unseeded `Math.random`, no CSS transitions.
- Every scene boundary uses `TransitionSeries` with a varied presentation; every element has an in and an out; each scene has a living ambient layer.
- Follow the installed official Remotion skills (`remotion-best-practices` and friends) for API details instead of guessing.
- Audio: music bed + sparse SFX; voiceover only from an approved script (recording or approved TTS, verified by listening). Normalise the final mix.

**Static** → read `references/static-ads.md`. Build at exact pixel size from `assets/starter/soko-static-ad.html`, screenshot to PNG with headless Chrome, and look at the result.

**Copy pack** → read `references/copywriting.md`.

### 5. Verify before saying it's done

- Video: `npm run lint`; render stills at every scene beat and every transition midpoint and actually look at them (no clipped text, correct logo, loaded assets, safe areas, readable hold); render the MP4; probe it with `scripts/check-deliverable.sh` (dimensions, fps, duration, codec, audio, loudness). Fix what fails and re-check.
- Static: open each PNG at its real size; check spelling, contrast, margins, CTA, logo, no clipped text.
- Copy: count characters against the platform limits; trace every number to the brief or `facts.md`.
- Never claim a render or export you did not run.

### 6. Deliver

Report exactly (template in `references/qa-checklist.md`): files and paths, format/duration/fps, channel fit, the copy pack, what is placeholder or assumed, asset licences, and the one-line re-render command.

## Reference map — read only what the job needs

| File | Read when |
|---|---|
| `references/facts.md` | every ad that mentions a Soko fact, price, plan or claim |
| `references/brand.md` | choosing colours, type, logo usage, tone of voice |
| `references/ad-formats.md` | deciding sizes, durations, character limits, naming |
| `references/story-playbook.md` | writing any video or campaign beat sheet |
| `references/copywriting.md` | writing captions, primary text, headlines, CTAs |
| `references/motion-system.md` | building or reviewing a video's motion |
| `references/video-production.md` | setting up, voicing, rendering and checking a video |
| `references/static-ads.md` | making posters, carousels, thumbnails |
| `references/qa-checklist.md` | before delivery, and for the delivery-note template |

## Quality bar

Could this run beside the best ads in the feed — a Google, Whop or Atlas film, or Soko's own 15-second ad — without looking like a template? If a scene is a static title card, a fade-only transition, or a rectangular stock photo where a cutout belongs, rebuild that scene. If the copy could be about any shop, it isn't done. If any number can't be traced, cut it.
