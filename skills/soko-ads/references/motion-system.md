# Motion system — how Soko ads should move

This is Soko's motion direction, distilled from proven motion-design and video
principles (see the repo README for credits). Read it before building or reviewing
any video. The short version: **every element has a reason and
an in-and-out, every cut carries momentum, every frame is deterministic, and no frame
is ever static.**

## 1. Three pillars (decide these before code)

| Pillar | Question | Drives |
|---|---|---|
| **Emotional intent** | What should the viewer feel? Soko: relief, momentum, "I can do this". Seller ads: appetite, desire, trust. | energy, spring stiffness, pacing |
| **Visual narrative** | What is the 3–5 beat micro-story? | scene order, which element is hero |
| **Motion craft** | Why does each move feel believable? | overshoot, secondary motion, follow-through, weight |

Three layers per scene — flat videos feel like slideshows:

- **Primary** — the one thing the eye follows (headline landing, phone rising, order
  card flying in).
- **Secondary** — supporting life (price tag popping after the cutout, pill pressing
  squashing the letters, chat bubbles jittering).
- **Ambient** — background life (gradient drift, seeded particles/grain, slow
  push-in on a photo) so no frame is dead.

## 2. Soko motion personality — *Confident, brisk, grounded*

| Trait | Value |
|---|---|
| Spring configs | entrances `damping 12–15, stiffness 100–160`; settles, never elastic wobble |
| Accent curve | `Easing.out(Easing.cubic)` for arrivals; `Easing.in(Easing.cubic)` for leaves |
| Overshoot | ≤ 8% on UI pills, 0% on logos and type (critically damped) |
| Scene length | 2–3.4 s (60–102 frames) per idea |
| Signature | lime underline/pill drawing or springing in under the accent word; soft lime glow behind the CTA |
| Never | floaty 1 s eases, cartoon bounce on the logo, more than one accent colour, lens flares |

Kinetic typography is a first-class citizen: Montserrat 800, tight tracking
(`-0.02em`), uppercase hooks, word-by-word or line-by-line reveals, ONE lime accent
word, mask/translate-up reveals rather than plain opacity fades. Squash/stretch on
landing is allowed for letterforms only if subtle and critically damped.

## 3. Timing at video scale

UI millisecond tables from the motion-design skill don't transfer literally to
30 fps video — scale them by role:

| Event | Frames @30 fps | Notes |
|---|---|---|
| Micro feedback (tap ring, pill press, like pop) | 4–8 f | still feels instant |
| Element entrance | 10–18 f | spring/pop + translate + fade; hero first, largest |
| Element exit | 8–12 f | accelerate away, finish before or with the scene transition |
| Stagger between siblings | 4–14 f | ≤ 0.5 s total stagger per group |
| Line-by-line headline reveal | 8–11 f apart | after the previous line lands |
| Scene transition | 10–20 f | 15 f (0.5 s) default |
| Soft hold before CTA / lockup | 0.5–1 s | let the last line land |
| End lockup / CTA hold | ≥ 1.5 s, 2.5 s+ on a 15 s ad | fully readable, then clean tail |

Readability caps: **≤ 3 words/second** on screen, headline ≤ 6 words, one idea per
scene. If the copy can't be read twice in its scene, cut words — don't shrink type
below the safe-area legibility.

## 4. Transitions and continuity

- Build the timeline with `TransitionSeries` (`@remotion/transitions`). Never
  butt-joint `<Sequence>`s or hard-cut between scenes (unless the brief asks for
  jump-cut style).
- **Vary the presentation by beat and meaning:** `slide` for a push forward, `fade`
  for a change of place/breath, `wipe` for a reveal/section change, `iris` or
  `zoom`/blur for a highlight. Don't repeat one transition everywhere; don't use all
  of them either.
- Timing: `springTiming` (damped, `damping: 200`) for premium settle;
  `linearTiming` for wipes and mechanical reveals.
- **Overlap math:** total = Σ scene durations − Σ transition durations. Decide target
  length first, then size scenes so the composition lands exactly on it
  (15 s = 450 f = 5 × 102 − 4 × 15).
- Elements exit *with or before* the scene transition; never let a half-gone element
  ride into the next scene.
- Each cut should inherit velocity, axis or light from the previous shot (momentum
  hand-off).

## 5. The layered recipe (what makes a Soko ad look premium)

Build each scene from these layers — don't repeat one favourite trick:

1. **Hook (0–2 s)** — one of: problem question with the pain in chat bubbles (the
   Soko opening), bold claim type slam, UI-alert ("New order") appearing out
   of chaos, or a macro product hero. It must hand momentum into scene 2.
2. **Kinetic type** — masked/translate reveals, one accent word in lime, optional
   underline stroke drawing in (`stroke-dashoffset`/scaleX) under the accent word,
   staccato one-word beats ("TAP. ORDER. DONE.").
3. **UI-as-cinema** — the most valuable pattern for Soko: animate the real interface
   large and legible: a storefront phone filling with product rows, a lime progress
   bar drawing, a CTA pill pressing with squash, tap rings, an order card flying in,
   quantity steppers, a total counting up, a "New order" toast. Every state change is
   a physical press/roll/draw — not an unmotivated fade.
4. **Shape and field** — radial green glow breathing behind the action, seeded
   floating bubbles/particles, dot/line fields, a lime progress ring; deterministic
   only (hash/seeded positions, never `Math.random` directly).
5. **Product / card hero** — phone mock, product card, theme cards fanned or stacked
   in 3D with soft shadows and varied rotation/depth; product cutouts (transparent
   PNG) rather than rectangular panels when the product is the hero.
6. **Momentum transitions** — a chat bubble group blown off-screen becomes the
   slide that brings the phone in; the order card flies into the WhatsApp panel; the
   theme pill wipe reveals the lockup.
7. **End lockup** — clean field, official mark + Soko wordmark, lime CTA pill, URL,
   tagline. Damped scale/pop only — never warp the logo. Hold, then fade tail.
8. **Sound** — sub/impact on the hook, whooshes locked to transition frames, UI
   ticks on taps and pops, a resolved chime/impact on the lockup. Silence only when
   the brief says so. Never let SFX step on a VO word.
9. **The quality test** — could this play beside the best ads in the feed (Google,
   Whop, Atlas, Soko's own 15-second ad) without looking like a template? A static
   title card, a stock-photo collage, or a fade-only transition fails — rebuild that
   scene.

## 6. Determinism and Remotion rules

- Frame-based only: `useCurrentFrame()`, `interpolate()`, `spring()`, `Sequence`,
  `TransitionSeries`. No `Date.now`, `setTimeout`, `requestAnimationFrame`, no
  unseeded `Math.random`, no CSS transitions/animations.
- Formats derive from `useVideoConfig()`: scale by `min(width, height) / 1080` (or
  width/1920) so one component serves 9:16, 1:1 and 16:9. Never hard-code pixel
  positions tuned to one canvas.
- Keep copy, colours, timing and layout in named constants at the top of the file;
  small reusable subcomponents.
- Fonts loaded via `@remotion/google-fonts` (or `@remotion/fonts`); `staticFile()` for
  assets; register every composition with a unique ID in `Root.tsx`.
- No emojis in frames. Icons are inline SVG or supplied PNGs.
- Consult the installed official Remotion skills (`remotion-best-practices`,
  `remotion-create`, `remotion-markup`, `remotion-render`, `remotion-captions`,
  `remotion-multimedia`, …) for API details instead of guessing.
- Accessible alternatives: export a poster still, keep on-screen copy/captions for
  silent autoplay, and give the copy pack plain-language captions.

## 7. Anti-patterns (reject in review)

- Scene that is a static title card; fade-only transitions; one transition repeated.
- Elements that appear with no exit; hero that doesn't enter first/largest.
- Hard cuts, dead air, or the CTA appearing < 1.5 s before the end.
- Rectangular photo panels or drawn shapes where a real cutout belongs; fake logo.
- More than one accent colour; lime-on-white text; tiny low-contrast support copy.
- Text inside platform UI zones; 9+ word headlines; copy faster than 3 words/sec.
- Emoji icons, sparkles/stars, unlicensed footage, invented numbers or claims.
- Fixed pixel layouts that break at 1:1 or 16:9.
- Claiming a render/preview passed without actually running it.
