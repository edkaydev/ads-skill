# Story playbook — from brief to beat sheet

Every Soko ad is a tiny story with one job. Write the beat sheet before touching
code. If you can't say the ad in one sentence ("A fried-chicken shop turns 'inbox
for price' chaos into WhatsApp orders in 15 seconds"), the ad isn't ready.

## The spine

```
HOOK (0–2s)  →  TENSION / OLD WAY  →  TURN (show the product)  →  PROOF  →  CTA LOCKUP (hold ≥1.5s)
```

- **Hook** — stop the thumb: a pain in the customer's own words, a bold true claim,
  or a product hero already in motion.
- **Tension** — the old way, shown not told: chat bubbles, "DM for price", missed
  calls, a messy notebook.
- **Turn** — the product doing its job on screen: a Soko storefront filling with
  products, a cart turning into a WhatsApp order, a buzzer going off.
- **Proof** — one concrete, traceable fact or demo: themes, "0% commission",
  "2 months free", a real price, a real product, a real promo code.
- **CTA** — lockup (mark + wordmark), one action, URL, tagline. Hold it.

One message per scene. One accent word per headline. If a scene has two ideas, cut
one. If a number isn't in the brief or `references/facts.md`, cut it.

---

## Mode A — Platform ad (Soko to sellers)

**Audience:** small-business owners who sell through Instagram DMs / WhatsApp today.
**Promise:** a real online store in minutes, orders in WhatsApp, no cut of sales.
**CTA:** Start Selling → getsoko.co.

### 15 s master — 450 frames @ 30 fps, 5 scenes × 102 f, 15 f transition overlap

Total = 5 × 102 − 4 × 15 = 450. This is the proven Soko 15-second rhythm.

| # | Frames | Job | On-screen copy (example) | VO line (example) | Visual | Enter / exit |
|---|---|---|---|---|---|---|
| 1 | 0–101 | **Pain** | `STOP SAYING` / `"INBOX FOR PRICE."` | "Still answering 'price?' all day?" | 6–10 chat bubbles pop in around the frame (Price?, Is this available?, Send pic, Last price?, Do you deliver?, Location pls), jitter slightly, then blow away left as the headline lands | Bubbles spring in staggered 8 f apart, exit accelerating up-left from f 66; headline lands last 1.5 s |
| 2 | 102–203 | **Turn** | `YOUR STORE.` / `IN MINUTES.` + `No code needed.` | "Put your whole shop online, in minutes." | Phone mock rises: Soko lockup, lime progress bar draws, 3 product rows stagger in with name + price (Pexels/product photos, real or clearly sample prices) | Slide in from right (transition 1, spring 15 f); phone springs from below; rows 14 f apart; lime bar `scaleX` 0→1 |
| 3 | 204–305 | **Product moment** | `TAP. ORDER.` / `DONE.` + `Share your link. Get orders on WhatsApp.` | "Share your link. Orders land on WhatsApp, already written out." | Product card with photo + lime `Order on WhatsApp` pill; tap ring pulses on the pill; a WhatsApp order card flies in from the left ("New order · 2× Wings Platter · Total: UGX 98,000") | Fade transition; ring pulse 16→30 f; order card flies in 34→62 f ease-out |
| 4 | 306–407 | **Proof** | themes stack (Vogue, Circuit, Feast) + `0% COMMISSION` pill + `Your brand. Your rules.` | "Themes built for your trade. Zero commission on your sales." | Three theme cards shuffle/cycle as a 3D-ish stack (active card full opacity, others 0.35 opacity, offset 26 px, −3°); lime pill springs in | Wipe from left (linear 15 f); active card switches every 24 f; pill pops at f 66 |
| 5 | 408–509 → ends 450 | **CTA lockup** | mark + `Soko` wordmark + lime pill `Start Selling` + `getsoko.co` + `Sell Without the Chaos` | "Soko. Start selling at getsoko dot come." | Centred stacked lockup on a green-glow radial; pill has a soft lime glow and gentle pulse | Fade; mark pops f 4; wordmark fades 10–24; pill 20–34; URL 28–42; tagline 36–50; clean tail to f 450 |

**Audio bed:** 120 BPM afro-pop/original bed at ~0.35–0.4 volume under VO at 0.9–1.0
(duck while speaking); click/UI ticks on bubble pops, tap and pill landings; a
whoosh into the store scene; a deep hit on the order card; an impact on the lockup.
One VO line per scene, timed to that scene's measured audio, never squeezed.

### 30 s extension

Keep the 15 s spine and insert two proof beats after scene 3:
- **Theme showcase** (per-trade fit): cycle 4–6 themes with their trade label, each
  held ~1 s.
- **How it works** (3 steps): "Create your store → Add products → Share your link",
  shown as 3 UI cards with the Soko flow (matches the site's five-step story —
  compress, don't contradict).
Then close on the same lockup. No new claims.

### Other platform angles (same spine, different hook)

| Angle | Hook | Proof beat | CTA |
|---|---|---|---|
| **Price transparency** | `PUBLISH YOUR PRICES.` / `"INBOX FOR PRICE" COSTS YOU MONEY.` | Product card + lime price tag | Start Selling |
| **Trial** | `2 MONTHS FREE.` / `NO ACTIVATION FEE.` | 3-step setup or theme stack | Start Selling |
| **0% commission** | `0% COMMISSION.` / `KEEP YOUR MONEY.` | Plan comparison card (Starter / Pro) | Start Selling |
| **Trade fit** | `YOUR SHOP, YOUR THEME.` | Themes for fashion, food, gadgets, salons | Start Selling |
| **WhatsApp order** | A WhatsApp notification sound + "New order" card slides in | Order detail card + "already written out" | Start Selling |

---

## Mode B — Seller shop ad (shop to buyers)

**Audience:** the shop's customers on IG/TikTok/WhatsApp Status.
**Promise:** the product they want, at the seller's price, ordered on WhatsApp.
**CTA:** Order on WhatsApp → the shop link (`<shop>.sokoshops.co` or custom domain).
Facts come only from the seller (see `facts.md` §Seller shop ads).

### 10 s seller ad — 300 frames, 4 scenes × 84 f, 12 f overlap (4×84 − 3×12 = 300)

| # | Frames | Job | On-screen copy | Visual | Motion |
|---|---|---|---|---|---|
| 1 | 0–83 | **Hero** | `[PRODUCT NAME]` + price tag | Transparent-PNG cutout of the product on a colour/glow field (or full-bleed real photo as backdrop), slow push-in 1.03→1.10 | Cutout springs in with slight overshoot-free settle; ambient drifting shapes/grain; price tag pops after 0.5 s |
| 2 | 84–167 | **Desire / detail** | `[ONE REAL BENEFIT OR INGREDIENT]` — e.g. `Crispy. Spicy. Yours.` | Macro detail card / second angle / three small cutouts in a fan | Staggered pop 6–8 f apart; cards tilt in 3D; exit accelerating up |
| 3 | 168–251 | **Offer + order** | `ORDER ON WHATSAPP` pill + hand/pointer tap; chat bubble with the order | Product card + lime CTA pill; tap ring; a WhatsApp message bubble slides in with "I want 1× [product]" | Tap ring 12→26 f; bubble flies in from the right; UI press squash on the pill |
| 4 | 252–335 → ends 300 | **Lockup / CTA** | Shop name + `Order on WhatsApp` + `[shop].sokoshops.co` + optional "Powered by Soko" with mark | Seller brand field (use the shop's own colours if supplied; else Soko dark system) | Logo/name springs in, pill pops and pulses, URL fades, hold ≥ 1.5 s |

### 15 s seller ad

Add a **“how to order”** scene between 2 and 3: 3-step UI — "1. Tap the link →
2. Add to cart → 3. Send order on WhatsApp" — or a second product hero. Keep the
same lockup.

### Seller ad rules

- Only the seller's real products, prices, variants and offers. No promo code unless
  the shop's promo is supplied.
- Show the actual shop link on screen in the end card.
- The seller's logo/colours win over Soko's when supplied; keep Soko's dark system as
  the default fallback so any ad looks on-brand out of the box.
- No emoji in frames, no fake "sale ends tonight", no fake stock counts.

---

## Mode C — 6 s bumper (180 frames)

`Hook headline (0–60) → product/UI moment (45–135) → lockup (120–180)` with 10 f
overlaps: 3 scenes × 66.7 f. Use for retargeting, Stories mid-roll, YouTube
bumpers. No voiceover needed; one headline, one visual, one CTA.

---

## Hook bank

Pick one, make it specific, keep it honest. Headlines are ≤ 6 words, one accent word.

**Pain hooks (platform)**
- `STOP SAYING "INBOX FOR PRICE."`
- `"IS THIS AVAILABLE?"` / `ANSWER ONCE.`
- `YOUR DMs ARE NOT A SHOP.`
- `PRICE? PRICE? PRICE?` (stacked bubbles)
- `STILL TAKING ORDERS IN YOUR DMs?`

**Claim hooks (platform — only if in `facts.md`)**
- `YOUR STORE. IN MINUTES.`
- `2 MONTHS FREE.` / `NO CATCH.`
- `0% COMMISSION.` / `KEEP YOUR MONEY.`
- `YOUR SHOP NEEDS A LINK, NOT A NOTEBOOK.`
- `SELL WITHOUT THE CHAOS.`

**Product hooks (seller)**
- `[PRODUCT] JUST LANDED.`
- `THIS IS THE ONE.` + cutout hero
- `[PRICE].` shown as a giant lime tag
- `FRESH OUT OF THE KITCHEN.` / `HOT. FAST. YOURS.`
- `FROM [SHOP] TO YOUR DOOR.` (only if the seller delivers)

**Hooks to avoid:** vague statements ("Success starts here"), questions about the
viewer's feelings, anything that needs sound to make sense, anything that requires
a number you don't have.

## CTA bank

| Audience | On-screen CTA pill | URL / line | Hold |
|---|---|---|---|
| Platform | `Start Selling` | `getsoko.co` · `Sell Without the Chaos` | ≥ 1.5 s, lockup ≥ 2.5 s on 15 s |
| Platform (trial) | `Start 2-Month Trial` (only if trial is current) | `getsoko.co` | ≥ 1.5 s |
| Seller shop | `Order on WhatsApp` | `[shop].sokoshops.co` | ≥ 1.5 s |
| Retargeting | `Set Up Your Store` | `getsoko.co` | ≥ 1.5 s |

## Beat sheet template (fill before building)

```
AD:            [one-sentence promise]
MODE:          Platform | Seller shop
AUDIENCE:      [who] · [where they'll see it]
FORMAT:        [WxH] · [seconds]s · 30 fps
HOOK:          [first 1.5 s, on-screen + visual]
BEATS:         # | frames | copy | VO | visual | transition | audio
FACTS USED:    [each traced to brief or facts.md]
ASSETS:        [supplied / downloaded+licence / placeholder]
CTA:           [pill text] → [URL]
```

If the user asked for a script or storyboard only, stop after this table. Otherwise
build it.
