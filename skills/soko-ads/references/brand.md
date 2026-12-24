# Soko brand system for ads

The ad system is a dark, confident, lime-accented look built from Soko's
15-second reference ad: near-black green field, one electric lime accent, heavy
Montserrat headlines, the official Soko mark + Pacifico wordmark, WhatsApp green
reserved for order moments. Machine-readable copy: `assets/brand-tokens.json`.

## 1. Logo and lockup

- **Mark:** `assets/soko-mark.png` (RGBA, transparent, official S mark from
  getsoko.co). Use as supplied. Never redraw it, trace it, recolour it, add effects,
  stretch it, rotate it or crop into it.
- **Wordmark:** the word "Soko" set in **Pacifico** (400), white on dark. That is the
  lockup used in the film and matches the site header. Don't set the wordmark in
  Montserrat, Inter or any other face.
- **Lockup:** mark left, wordmark right, vertically centred, gap ≈ 0.22 × mark height.
  Standalone stacked lockup: mark centred above wordmark (end card).
- **Clear space:** at least 0.25 × mark height on all sides, clear of other elements.
- **Minimum size:** 32 px mark height on digital.
- **On imagery:** only on a calm area or with a dark scrim behind it; never over busy
  detail.
- **Seller ads:** lead with the seller's shop name (from the brief) and put the
  "Order on WhatsApp" CTA in the lockup; the Soko mark may sit small as "Powered by
  Soko" or be omitted. Don't pass a seller ad off as a Soko platform ad.

## 2. Colour

| Token | Hex | Use |
|---|---|---|
| `bg` | `#0b100c` | canvas — all video scenes and dark posters |
| `panel` | `#141b15` | cards, bubbles, phone body |
| `panelRaised` | `#1e2b1a` | order card, highlighted panel |
| `brandGreen` | `#63b968` | soft brand moments, secondary marks |
| `lime` | `#a3e635` | THE accent: one word per headline, CTA pills, progress/underline strokes, prices |
| `whatsapp` | `#25d366` | WhatsApp UI, "New order" label, order border |
| `white` | `#f7f9f4` | primary text on dark |
| `muted` | `#9aa79b` | supporting lines, legal text |
| `line` | `rgba(247,249,244,0.14)` | hairlines, card borders |

Light editorial variant (for paper-style static cards and theme previews):
`paper #f5f1ea`, `ink #17130e`, `muted #6b665e`. Theme samples used in the film:
Vogue `#f5f1ea`/`#17130e`, Circuit `#101318`/`#7dd3fc`, Feast `#2b0a12`/`#ffb347` —
they are illustrations of Soko themes, not the Soko palette.

Rules that keep it premium:

- **One accent.** Lime is scarce: the accent word in a headline, the CTA pill, an
  underline stroke. If everything is lime, nothing is.
- Lime never sits as text on white/paper (fails contrast). On paper, use ink text and
  a lime pill or highlight block.
- WhatsApp green is semantic — only for order / chat moments.
- Backgrounds are radial or linear gradients between `#16241a`/`#1a2b18`/`#1d3319`
  and `bg`, never flat muddy fills; keep ≥ 4.5:1 for body text and ≥ 3:1 for large
  headlines.

## 3. Typography

| Role | Family | Weights | Notes |
|---|---|---|---|
| Headlines, prices, UI | **Montserrat** | 700–800 | tight tracking `-0.02em`, line-height 1.04, uppercase for hooks |
| Body, support lines | **Inter** | 400–700 | captions, sublines, legal |
| Soko wordmark | **Pacifico** | 400 | only for the word "Soko" |

- Load every face in code (`@remotion/google-fonts/Montserrat`, `Inter`, `Pacifico`
  or `@remotion/fonts` for a supplied file). Never rely on a system font at render time.
- One idea per headline; ≤ 6 words; one accent word (lime). Support line ≤ 6 words,
  in `muted`.
- All text stays inside the platform safe area (`ad-formats.md`).
- No emojis. No decorative sparkles or stars anywhere — founder rule.

## 4. Motion signature

- **Personality:** *Confident / Energetic-Corporate* — brisk spring entrances
  (damping 12–15, stiffness 100–160), no floaty eases, no cartoon bouncing.
- **Signature move:** the lime underline/pill that draws or springs in under the
  accent word; a green glow behind the CTA.
- **Feel:** fast, clear, grounded — "made for a phone": big type, clean UI cards,
  chat bubbles, real product cutouts.

## 5. Voice

- Plain-spoken, concrete, confident, warm. Talk like a sharp shop owner's friend.
- Lead with the customer's pain in their own words: "Inbox for price.", "Is this
  available?", "Last price?". Then show the fix.
- Short sentences. Specific nouns. Numbers only from `facts.md` or the brief.
- No hype ("revolutionary", "game-changer", "unlock"), no exclamation stacking, no
  jargon ("omnichannel", "frictionless commerce").
- Tagline: **Sell Without the Chaos.** Platform CTA: **Start Selling** →
  `getsoko.co`. Seller CTA: **Order on WhatsApp** → the shop link.

### Say / don't say

| Say | Don't say |
|---|---|
| "Your store, in minutes." | "The ultimate all-in-one commerce suite." |
| "Orders arrive on WhatsApp, already written out." | "Seamless omnichannel fulfilment." |
| "2 months free. No activation fee." | "Free forever!" |
| "0% commission." | "Earn thousands in weeks." |
| "Stop saying 'inbox for price'." | "Say goodbye to your business problems." |
| "Only 2 left" (when the shop really has 2) | invented countdowns, fake stock |

## 6. Asset provenance

- The Soko mark is the brand owner's trademark; use it only for Soko's own ads and
  Soko sellers' shop ads.
- Product photos, cutouts, music, SFX and fonts must be supplied, owned or licensed.
  Log every downloaded or generated file (source, licence, date) in the ad's
  `CREDITS.md`; flag non-commercial licences before delivery.
- Audio is not bundled with this skill. Use a cleared music bed (original,
  synthesised or licensed), recorded or approved-TTS voiceover, and licensed SFX;
  log every file's source and licence in `CREDITS.md`.
