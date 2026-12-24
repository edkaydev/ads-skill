# QA checklist and delivery note

Run this before saying anything is done. A failed box is fixed and re-checked, not
explained away. Never claim a render, screenshot or test you didn't actually run.

## 1. Truth

- [ ] Every price, plan limit, trial length, feature, offer, statistic and claim
      traces to the brief or `references/facts.md` (and `facts.md` is ≤ 30 days old,
      or was re-verified on this run).
- [ ] No invented testimonials, ratings, customer counts, scarcity/countdowns,
      guarantees, competitor claims, or "available" features that are "coming soon".
- [ ] Seller ads use only the seller's supplied products, prices, offers, delivery
      facts and shop link.
- [ ] Soko URL is `getsoko.co`; seller URL exact as supplied.

## 2. Brand

- [ ] Official Soko mark from the supplied PNG, undistorted, uncleaned, clear space
      kept; wordmark in Pacifico beside it where a lockup is used.
- [ ] Palette from `brand-tokens.json`: `bg #0b100c`, one lime accent, WhatsApp green
      only for order moments; contrast ≥ 4.5:1 body / ≥ 3:1 large headlines.
- [ ] Fonts loaded in code: Inter, Montserrat, Pacifico only (or supplied brand font).
- [ ] No emojis in frames or on-screen copy; no sparkles or stars anywhere.
- [ ] Copy in Soko voice: plain, concrete, no hype; one accent word per headline.

## 3. Video — story and motion

- [ ] Hook lands in the first 2 seconds and names a real pain, claim or product.
- [ ] One message per scene; on-screen copy ≤ 3 words/second; headline ≤ 6 words.
- [ ] Every scene boundary is a varied `TransitionSeries` transition (no hard cuts).
- [ ] Every element enters and exits; ambient layer alive in each scene; no static
      title-card scene, no fade-only transition repeated.
- [ ] Total length is exact (Σ scenes − Σ transitions = composition frames).
- [ ] CTA lockup holds ≥ 1.5 s, fully readable; clean final frame/fade tail.
- [ ] Copy, prices and logos sit inside the platform safe area (`ad-formats.md`).

## 4. Video — technical checks (commands in `video-production.md`)

- [ ] `npm run lint` passes (eslint + tsc).
- [ ] Check-frame stills rendered at **every scene beat and every transition
      midpoint**, opened and inspected: no clipped/overlapping text, no smeared
      midpoint, assets loaded, cutouts transparent, logo correct.
- [ ] Render ran with no errors; output exists at the reported path.
- [ ] `scripts/check-deliverable.sh` passes: width/height, fps, duration within
      ±0.1 s, H.264 video, AAC audio present when audio was intended.
- [ ] Loudness measured for finished audio cuts: ≈ −14 LUFS integrated (web −16 ok),
      true peak ≤ −1.5 dBTP, no clipping.
- [ ] Contact sheet (`scripts/make-contact-sheet.sh`) opened for a full-length look.
- [ ] Audio: music/SFX sparse and on-beat; VO from approved script only; speech not
      squeezed to pre-set scene lengths; captions present if speech carries meaning.

## 5. Static images

- [ ] Built at exact pixel size from the starter or equivalent; PNG/JPG exported.
- [ ] Opened at 100%: spelling, price, URL, logo, margins, safe zones, no clipped or
      overflowing text, CTA visible, contrast holds.
- [ ] One lime accent rule kept; no emojis/sparkles/stars.
- [ ] Alt text written for each image.

## 6. Copy pack

- [ ] Character counts checked against platform limits.
- [ ] Every channel has: hook, proof, one CTA, correct link.
- [ ] Hashtags: 3–6 IG, 3–5 TikTok, 1–2 X, none on Status; true to audience.
- [ ] Spelling, product names, prices, currency format checked.

## 7. Handover hygiene

- [ ] Files named and foldered per `ad-formats.md` §4; no `out/`/`node_modules` junk.
- [ ] `CREDITS.md`: every downloaded/generated asset has source, licence, date;
      placeholders listed; non-commercial licences flagged.
- [ ] `README.md` in the campaign folder: beat sheet, composition ID(s), exact
      render + still commands, assumptions.
- [ ] Placeholders / assumptions stated plainly (missing product photo, demo price,
      unapproved copy, missing logo, voice not recorded).
- [ ] Remotion licence note for teams > 3 people.

## Delivery note template

```md
## Delivered — <campaign name>

**What it is:** <one sentence>

| File | Format | Spec | Channel |
|---|---|---|---|
| <path> | MP4 | 1080×1920 · 30 fps · 15.0 s · H.264 + AAC · −14.1 LUFS | TikTok, Reels, Shorts |
| <path> | PNG | 1080×1350 | IG/FB feed |
| <path> | COPY.md | captions, primary text, headlines, hashtags | Meta, IG, TikTok, X, Status |

**Facts used:** <each fact → brief line / facts.md row | date verified>
**Composition IDs:** <ids> · **Preview:** `npm run dev`
**Re-render:** `npx remotion render src/index.ts <Id> out/<file>.mp4 --codec=h264`
**Checks run:** lint ✓ · stills ✓ (n beats + m midpoints) · ffprobe ✓ · loudness ✓
**Placeholders / assumptions:** <list or "none">
**Assets & licences:** <CREDITS.md path, notes; Remotion team licence if > 3>
```
