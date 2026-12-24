# Video production — build, voice, render, verify

How to turn a beat sheet into a finished MP4 with Remotion. Pairs with
`motion-system.md` (the craft) and `story-playbook.md` (the script). Everything
here works in any Remotion 4 project — use the team's existing one, or make a new
one in two commands.

## 0. Preflight

- **Project:** any Remotion 4 project with React 19. If you don't have one yet:

  ```bash
  npx create-video@latest soko-ads-video     # choose the Blank template
  cd soko-ads-video
  npm i @remotion/transitions @remotion/google-fonts
  ```

  Node `^20.19 || ^22.13 || >=24`. If `node_modules` is missing in an existing
  project, run `npm install` once.
- **Look first:** read the project's `README.md` / `CLAUDE.md` if present,
  `package.json`, `src/Root.tsx` (where compositions are registered) and
  `src/index.ts` (the entry point). Check `public/assets/` for what already exists;
  never assume filenames.
- **Assets:** if the brief names or implies a resource (logo, product photo, music),
  fetch it, verify it, save it under `public/assets/` and log it in `CREDITS.md`.
  Use a labelled placeholder only if the fetch genuinely fails — and say so in the
  delivery note.
- **Logos first:** the Soko mark ships with this skill at `assets/soko-mark.png`;
  put it at `public/assets/img/logo/soko-mark.png`. For seller ads use the seller's
  supplied logo; never download a third-party mark.

## 1. Start from the starter

`assets/starter/SokoAdTemplate.tsx` is a self-contained, format-agnostic 15 s
composition with the five-beat Soko structure (Chaos → Store → Order → Proof →
Lockup), demo products, and editable `COPY`, `COLORS`, `PRODUCTS` constants.

```bash
mkdir -p src/ads public/assets/img/logo public/assets/img/ads
cp <skill>/assets/starter/SokoAdTemplate.tsx src/ads/SokoAdTemplate.tsx
cp <skill>/assets/soko-mark.png public/assets/img/logo/soko-mark.png
# Product photos the template expects (demo — replace with the campaign's real assets):
#   public/assets/img/ads/product-1.jpg, product-2.jpg, product-3.jpg
# Audio when you have it (template stays silent until AUDIO_ENABLED = true):
#   public/assets/audio/ads/bed.wav, vo1.wav … vo5.wav ; public/assets/sfx/…
```

Register it in `src/Root.tsx` with unique IDs for the formats you need:

```tsx
import { SokoAdTemplate, SOKO_TEMPLATE_FRAMES } from "./ads/SokoAdTemplate";

<Composition id="SokoTrialVertical" component={SokoAdTemplate}
  durationInFrames={SOKO_TEMPLATE_FRAMES} fps={30} width={1080} height={1920} />
<Composition id="SokoTrialSquare" component={SokoAdTemplate}
  durationInFrames={SOKO_TEMPLATE_FRAMES} fps={30} width={1080} height={1080} />
<Composition id="SokoTrialLandscape" component={SokoAdTemplate}
  durationInFrames={SOKO_TEMPLATE_FRAMES} fps={30} width={1920} height={1080} />
```

If the project's entry is not `src/index.ts` (check `package.json` scripts / the
`remotion` config), use the entry the project uses in the commands below.

The template scales every dimension from `min(width, height)`, so all three formats
work from one file. To pass your own products without editing the file, use
`defaultProps={{ products: [{ name, price, img }] }}` on the `<Composition>`.
Its `SokoAudio` block is off by default — set `AUDIO_ENABLED = true` and edit the
`AUDIO` paths after reading §3.

For 30 s spots, seller shop ads with other beats, or a new hook, clone the template
(or an existing Soko ad in the project) and edit `COPY`, `PRODUCTS` and the scene
bodies. Keep the same primitives. Copy must live in editable constants, never be
buried as string literals.

## 2. Build rules (short list — full craft in `motion-system.md`)

- Deterministic, frame-based animation only. No `Date.now`, no unseeded
  `Math.random`, no CSS transitions or timers. Renders must be reproducible
  frame-for-frame.
- Every scene boundary is a `TransitionSeries.Transition`; vary the presentation.
  Pad scene durations so the total lands exactly on target (15 s = 450 f =
  5 × 102 − 4 × 15).
- Every element enters (spring + translate, ease-out) and exits (accelerate + fade).
- Keep an ambient layer alive in every scene; slow push-in on photos (1.03 → 1.10).
- Scale from `useVideoConfig()` — no pixel values tuned to one canvas.
- Fonts: Inter (body), Montserrat 700–800 (headlines), Pacifico (Soko wordmark)
  loaded in code. No system-font roulette, no emojis in frames, no sparkles/stars.
- Hero products are transparent-PNG cutouts over fields, never rectangular panels;
  full-bleed real photos are fine as backdrop or atmosphere.
- Text inside the safe area (`ad-formats.md`), ≥ 4.5:1 contrast for body copy,
  ≥ 3:1 for large headlines; one accent word in lime.

## 3. Audio (optional for a first pass, expected for a finished platform ad)

Layers: music bed (whole ad) + SFX on beats (whooshes on transitions, clicks on UI,
impact on the lockup) + voiceover if the script calls for it.

- **Music bed:** original or royalty-free, 100–125 BPM for Soko. Record/synthesise
  or licence it; log the source in `CREDITS.md`. Mix it around 0.3–0.4 under VO,
  0.5–0.7 with SFX only.
- **SFX:** sparse and semantic — clicks on taps and pops, whooshes into scene
  changes, a deep hit on the order card, an impact on the lockup. Only use sounds
  you have the right to publish.
- **Voiceover** — only from an approved script, in order of preference: (1) a real
  recording by the team or a voice they've cleared; (2) an approved TTS service or
  local model the team already uses (keys come from environment variables — never
  commit them, never clone a voice without the owner's consent); (3) no VO — use
  silent on-screen copy. Pronounce names and numbers correctly (e.g. "UGX
  thirty-five thousand"); test once and fix the spelling phonetically if needed.
- **Lock timing to speech:** generate or record per scene, measure each clip with
  `ffprobe`, set each scene's length from its clip (± a small tail), then set the
  total. Never squeeze speech to fit pre-set scenes.
- **In Remotion:** `<Audio src={staticFile("assets/audio/ads/vo1.wav")} />` inside a
  `<Sequence from={…}>`; duck the music 12–18 dB under VO with a volume function of
  frame.
- **Loudness:** normalise the final mix to **−14 LUFS integrated, true peak
  ≤ −1.5 dBTP, LRA 11** for social feeds (−16 is acceptable for web/embedded).
  Verify with `ffmpeg` loudnorm/volumedetect and report the numbers.
- **Captions:** when speech carries meaning, add word-timed captions
  (`@remotion/captions`, or the installed `remotion-captions` skill) placed above
  the bottom UI zone. Never rely on audio alone for the message.

## 4. Verify (required before calling it done)

```bash
npm run lint                     # eslint + tsc must pass (or npx tsc --noEmit)
# check frames at every scene beat AND every transition midpoint
npx remotion still src/index.ts SokoTrialVertical out/qa/beat-01.png --frame=30
npx remotion still src/index.ts SokoTrialVertical out/qa/mid-12.png --frame=108
# render
npx remotion render src/index.ts SokoTrialVertical out/soko-trial-1080x1920-15s.mp4 \
  --codec=h264 --audio-bitrate=320k
# probe: dimensions, fps, duration, codec, audio, loudness
bash <skill>/scripts/check-deliverable.sh out/soko-trial-1080x1920-15s.mp4 1080 1920 15
# contact sheet for a quick human look
bash <skill>/scripts/make-contact-sheet.sh out/soko-trial-1080x1920-15s.mp4 out/qa/sheet.png
```

Open the stills and the contact sheet and actually look: logo correct and
undistorted, no clipped or overlapping text, nothing in platform UI zones, assets
loaded (cutouts transparent), transitions not smeared at midpoints, lockup readable
for ≥ 1.5 s, final frame clean. Fix, re-lint, re-check the affected frames. Never
claim a render or preview you didn't run.

If loudness normalisation is needed:

```bash
ffmpeg -i in.mp4 -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -c:a aac -b:a 192k -ar 48000 out.mp4
```

## 5. Delivery note

Report exactly: composition ID(s), output path(s), dimensions · fps · duration,
codec/audio, measured loudness, formats delivered, copy pack path,
placeholders/assumptions, asset licences (and the Remotion licence position for
teams over 3 people), the preview command (`npm run dev` / `npx remotion studio`)
and the exact re-render command. Use the template in `references/qa-checklist.md`.
