# Ad formats, sizes and limits

Pick the smallest set that satisfies the request. On a plain "make an ad", deliver
the **default pack**: one 15 s vertical video (9:16), its square cut (1:1) when the
project makes that trivial, two statics (1:1 and 9:16 or 4:5), and a copy pack for
Instagram, TikTok and WhatsApp Status.

## 1. Video

| Preset | Canvas | Aspect | Length | Where |
|---|---|---|---|---|
| Vertical (default) | 1080×1920 | 9:16 | 10 / 15 / 20 s | TikTok, Reels, Shorts, WhatsApp Status |
| Square | 1080×1080 | 1:1 | same as master | Feed posts, carousels |
| Portrait feed | 1080×1350 | 4:5 | 15 s | Instagram / Facebook feed |
| Landscape | 1920×1080 | 16:9 | 15 / 30 s | YouTube, website hero, presentations |

- **fps** 30 (60 only when the motion quality truly needs it). **Codec** H.264 MP4,
  yuv420p, AAC 48 kHz stereo. Silent is acceptable for a first pass; music + SFX is
  the standard for a finished platform ad; voiceover only from an approved script.
- **Structure by length**
  - **6 s bumper:** hook + product/lockup + CTA (2 beats, 3 scenes max).
  - **10 s seller ad:** product hero → price/offer → WhatsApp order moment → shop
    link lockup.
  - **15 s (default):** 5 scenes × ~102 frames with 15-frame transition overlaps
    → 450 frames. The Soko 15-second rhythm: problem → store → order → proof → lockup.
  - **20–30 s:** add proof (theme showcase, feature beat, seller testimonial quote
    if supplied verbatim) — never pad with slow holds.
- **Scene count:** 1 idea per scene; 2–3 s per scene at 15 s.

### Safe areas (critical text and logo)

| Canvas | Sides | Top | Bottom |
|---|---|---|---|
| 1080×1920 | 76 px (≈7%) | 180 px | 320 px |
| 1080×1350 | 64 px | 80 px | 140 px |
| 1080×1080 | 64 px | 64 px | 64 px |
| 1920×1080 | 96 px | 54 px | 54 px |

Keep captions, prices, CTA pills and logos inside these bounds — platform UI (caption
bar, like/share rail, progress bar) eats the rest. Backgrounds and ambient layers may
bleed to the edge.

### Readability budgets

- On-screen copy: **≤ 3 words per second** of screen time; headline ≤ 6 words; each
  line readable before the scene transition starts.
- CTA pill + URL hold: **≥ 1.5 s** fully readable and steady (small pulse ok).
- One accent word per headline; support line ≤ 6 words.
- Test at the smallest target: a 360 px-wide phone preview.

## 2. Static images

| Preset | Size | Where | Notes |
|---|---|---|---|
| Feed square | 1080×1080 | IG/FB/X feed | default poster |
| Feed portrait | 1080×1350 | IG/FB feed | best feed reach on Instagram |
| Story / Status | 1080×1920 | Stories, Status, TikTok photo | keep text clear of top 250 px & bottom 320 px |
| Link card | 1200×630 | Open Graph / X / LinkedIn | title-safe: keep text out of the bottom 100 px |
| Carousel | 1080×1350 × 3–5 | IG/LinkedIn/Facebook | slide 1 = hook, 2–4 = one proof each, last = CTA |

Format PNG (or JPG for photos, q ≥ 85). See `static-ads.md`.

## 3. Copy pack fields and limits

Count characters before delivery (including spaces). Platforms truncate aggressively.

| Placement | Field | Limit | Notes |
|---|---|---|---|
| Meta (FB/IG) feed | Primary text | 125 chars before "more" (up to 500) | front-load the hook and the offer |
| Meta | Headline | 40 chars | benefit or offer |
| Meta | Description | 30 chars | supporting proof / CTA |
| Meta | CTA button | — | `Learn more` (platform) / `Send message` or `Send WhatsApp message` (shop) |
| Instagram | Caption | 2,200 max; first 125 visible | hook line 1, proof, CTA, hashtags |
| TikTok | Caption | 2,200 max; first ~100 visible | short, 3–5 hashtags |
| X | Post | 280 chars | one idea, one link, 1–2 hashtags |
| Google Search | Headline | 30 chars each (×15) | at least 2 headlines pinned |
| Google Search | Description | 90 chars each (×4) | include the CTA |
| YouTube / pre-roll | Headline / subline | 40 / 40 | plus a 5 s bumper cut |
| WhatsApp Status | Caption | ~80 chars visible | short, no hashtags |
| LinkedIn | Post | 3,000 max; first 210 visible | more measured, business framing |

## 4. File naming and folder shape

```
deliverables/<campaign-slug>/
  soko-<campaign>-<mode>-<w>x<h>-<seconds>s.mp4     e.g. soko-trial-platform-1080x1920-15s.mp4
  soko-<campaign>-<format>-<w>x<h>.png              e.g. soko-trial-hook-1080x1350.png
  COPY.md                                           copy pack, all channels
  CREDITS.md                                        assets, sources, licences
  README.md                                         beat sheet + exact render commands
```

Lowercase, hyphens, no spaces, no dates in the video filename (the delivery note
carries the date). One folder per campaign so the team can re-render and reuse.

## 5. Channel notes

- **TikTok / Reels / Shorts:** the first 1.5 s decides; open on motion or a bold
  claim; captions or on-screen copy for silent autoplay; keep copy above the bottom
  UI zone; no "link in bio" as the only CTA — show where the link lives.
- **Meta feed:** square/portrait; text on image ≤ 20% is a safe habit; headline +
  description carry the offer; seller ads use the WhatsApp/send-message CTA.
- **WhatsApp Status:** vertical, fast, personal tone ("I found this for your shop"),
  short caption, no hashtags.
- **X:** landscape or square still / ≤ 15 s video with a clear first frame; copy is
  the hook.
- **Google Search:** text-first; headline = keyword + benefit ("Online Store for
  Your Business"), description = offer + CTA.
