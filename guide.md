# Team guide — how to make your own Soko ads

Everything you need to go from "we should post something" to a finished ad you can publish. No design or video experience required; your agent does the building, you steer and approve.

---

## 1. One-time setup (5 minutes)

1. **Install the skill** into the agent you use (Claude Code, Cursor, Codex, etc.):

   ```bash
   npx skills add edkaydev/ads-skill
   ```

   Or copy `skills/soko-ads/` into `~/.claude/skills/` (Claude Code). Restart the agent if it was already open.

2. **For video ads, have a Remotion project.** If you don't have one, your agent can create it, or do it once yourself:

   ```bash
   npx create-video@latest soko-ads-video   # pick the Blank template
   cd soko-ads-video
   npm i @remotion/transitions @remotion/google-fonts
   ```

   You need Node 20.19+, 22.13+ or 24+. (Remotion is free for teams of up to 3 people; larger teams need a [company licence](https://www.remotion.pro/license).)

3. **For static posters:** Google Chrome installed. That's it.
4. **For the checks:** `ffmpeg` and `ffprobe` installed (`brew install ffmpeg` on macOS).

Skipping steps 2–4 is fine if you only want captions and copy.

---

## 2. Decide what you're making

| You want… | Mode | CTA on screen | Link |
|---|---|---|---|
| More sellers to sign up for Soko | **Platform ad** | `Start Selling` | `getsoko.co` |
| Buyers to order a seller's product | **Shop ad** | `Order on WhatsApp` | the seller's `sokoshops.co` link |
| Only captions / post text | **Copy pack** | — | as above |

If you're not sure which mode an idea is, ask yourself: *who am I talking to — a seller or a buyer?* Platform = sellers. Shop = buyers.

---

## 3. Write the brief (the only part you have to do)

Gather these before you talk to the agent. Anything you leave out, the agent will choose a sensible default and tell you.

**Every ad**
- Who it's for and what you want them to do (one action).
- Where it will run: Instagram/Facebook, TikTok, WhatsApp Status, X, Google, or "everywhere".

**Platform ad**
- The angle: trial, 0% commission, themes, "stop answering 'price?'", a theme launch, a season…
- Any fact you want to feature. **Only facts from `getsoko.co` (or the brief) get used** — the skill carries a verified `references/facts.md` and re-checks it if it's older than ~30 days.

**Shop ad**
- Shop name and exact link (e.g. `https://your-shop.sokoshops.co`).
- Product(s): real name, real price, currency format (`UGX 35,000`).
- Any real offer or promo (e.g. "free delivery in Kampala this week") — only if it's true.
- Logo and product photos (attach them or give links), or say "use placeholders" if you don't have them yet.

---

## 4. Ask your agent

Copy one of these and fill the [brackets]. Attach your photos/logo to the chat.

**Video ad — platform**
> Use the soko-ads skill. Make a 15-second vertical (1080×1920) ad for Soko, aimed at [food vendors in Kampala]. Angle: [2 months free and 0% commission]. Run on TikTok and Reels. Include the captions for Instagram and TikTok.

**Video ad — shop**
> Use the soko-ads skill. Make a 10-second vertical ad for my shop [Mama's Kitchen], link [https://mamas-kitchen.sokoshops.co]. Hero product: [Wings Platter, UGX 35,000]. Product photos attached. CTA: Order on WhatsApp. Also make a 1080×1350 static poster with the same look and write the Instagram caption.

**Static set**
> Use the soko-ads skill. Design a 4-slide Instagram carousel (1080×1350) about [0% commission]. Include the caption and hashtags.

**Copy only**
> Use the soko-ads skill. Write the ad copy for [shop link] pushing [product, price]. Channels: Instagram, TikTok, WhatsApp Status. No video needed.

**Full campaign**
> Use the soko-ads skill. Full campaign for [the 2-month free trial]: one 15s vertical video, one square version, two statics, and copy for Meta, Instagram, TikTok and X.

What happens next: the agent confirms the mode and assumptions in a line or two, posts the beat sheet for the video, then builds. You don't need to approve each step — speak up if something looks off.

---

## 5. What you get back

A campaign folder plus files named like `soko-trial-platform-1080x1920-15s.mp4`:

- **Video:** 9:16 (TikTok/Reels/Shorts), and optionally 1:1 or 16:9, with audio (music/SFX/VO) when assets were supplied.
- **Statics:** PNGs at exact platform size (1080×1350 feed, 1080×1920 story) with alt text written.
- **`COPY.md`:** primary text, headlines, captions, hashtags per channel, character counts checked against each platform's limit.
- **Delivery note:** what was made, which facts were used and where they came from, what's a placeholder, what checks were run, and the exact commands to re-render.

Read the delivery note first. **Placeholders and assumptions are listed there** — a missing product photo or demo price is always flagged, never hidden.

---

## 6. Preview, tweak and re-render it yourself

**Video** (inside the Remotion project where the composition was registered):

```bash
npm run dev                                   # or: npx remotion studio  → live preview in the browser
npx remotion render src/index.ts <CompId> out/<file>.mp4 --codec=h264    # re-render after edits
npx remotion still  src/index.ts <CompId> out/qa/frame.png --frame=90    # one frame
```

Copy lives in editable constants (`COPY`, `PRODUCTS`, `THEMES`) at the top of the template / ad file — change words there, not in the scene bodies. Ask the agent for the composition ID if you can't find it (it's in the delivery note).

**Static:** edit the text in the copied `soko-static-ad.html`, then screenshot it (see `skills/soko-ads/references/static-ads.md` §1 for the Chrome command — the agent can also do it).

**Check before publishing** (video):

```bash
bash skills/soko-ads/scripts/check-deliverable.sh out/<file>.mp4 1080 1920 15
bash skills/soko-ads/scripts/make-contact-sheet.sh out/<file>.mp4 out/qa/sheet.png
```

The first script tells you if size, frame rate, length, codec, audio or loudness are off. The second gives you a grid of frames so you can eyeball the whole film in one image.

---

## 7. Publishing cheat sheet

| Where | What to use | Notes |
|---|---|---|
| TikTok | 1080×1920 video, 15–30 s | Caption: hook + proof + CTA in the first ~100 characters; 3–5 hashtags |
| Instagram Reels | 1080×1920 video | Same; keep text out of the top 180 px / bottom 320 px |
| Instagram/Facebook feed (static) | 1080×1350 | 4:5 takes the most vertical space in the feed |
| Stories / WhatsApp Status | 1080×1920 image or video | 15 s max per Status card; keep text out of top 250 px / bottom 320 px |
| Facebook/Meta ads | Video or 1080×1080 static | Primary text shows ~125 characters before "more"; headline 40; description 30 |
| X | Text + video/static | 280 characters total; 1–2 hashtags |
| Google Search | Headlines + descriptions | Headlines ≤ 30 characters each, descriptions ≤ 90 |

Full limits and exact pixel specs are in `skills/soko-ads/references/ad-formats.md`.

---

## 8. Rules of the road

The skill enforces these, but you should know them so you can catch mistakes:

- **Use only real facts.** Prices, limits, trial length, offers, delivery claims and shop links come from `getsoko.co` (verified) or from you. No invented reviews, ratings, customer counts, countdowns, guarantees or "number one" claims.
- **Soko's look:** official mark (never redrawn, recoloured or stretched), dark green `#0b100c`, one lime accent `#a3e635`, Inter + Montserrat headline type, Pacifico only for the Soko wordmark.
- **No emojis in video frames or on-screen copy; no decorative sparkles or stars.**
- **One accent per frame.** One lime word or a lime CTA pill — not three.
- **Assets must be yours or licensed.** Log what you use; don't pull random music or photos off the internet.

---

## 9. Troubleshooting

| Problem | Fix |
|---|---|
| The agent doesn't seem to use the skill | Check it's installed (`ls ~/.claude/skills/soko-ads`), restart the agent, or say "use the soko-ads skill" explicitly |
| A fact looks out of date | Tell the agent to re-verify on getsoko.co; it will update `references/facts.md` — commit that change so the whole team benefits |
| "Missing asset" / placeholder visible | Supply the photo, logo or audio file and ask for a re-render; or accept the placeholder as a draft |
| Static screenshot looks broken or blank | Make sure `soko-mark.png` sits next to the HTML, `product.jpg` exists, and the browser path is right; re-run with the Chrome command in `static-ads.md` |
| Fonts look like plain Arial | Video: `@remotion/google-fonts` needs network on first render — check your connection. Static: Chrome needs internet for Google Fonts, or self-host the font files |
| Render fails or is slow | Run `npm run lint` first — TypeScript errors are the usual cause. First render downloads Chrome Headless Shell and is slower |
| `ffprobe`/`ffmpeg` not found | `brew install ffmpeg` (macOS) or `sudo apt install ffmpeg` (Linux) |
| Loudness check fails | Ask the agent to normalise: target −14 LUFS, true peak ≤ −1.5 dBTP (`ffmpeg` command in `video-production.md` §4) |

---

## 10. Folder map

```
skills/soko-ads/
├── SKILL.md              the agent's instruction file
├── references/           facts, brand, formats, playbook, motion, production, copy, QA
├── assets/               Soko mark, brand tokens, the two starters
└── scripts/              check-deliverable.sh · make-contact-sheet.sh
```

Read `references/facts.md` before writing any Soko campaign by hand, and `references/qa-checklist.md` before shipping one.

---

## 11. Explore more

Want to go deeper into motion design and video craft? These are the public repos this skill learned from — install any of them alongside it:

- [LottieFiles/motion-design-skill](https://github.com/LottieFiles/motion-design-skill) — timing, easing, choreography, emotional intent
- [frankxai/awesome-motion-design-agent-skills](https://github.com/frankxai/awesome-motion-design-agent-skills) — motion direction, generative-media direction, Remotion video-agent workflow, site-motion audits
- [remotion-dev/skills](https://github.com/remotion-dev/skills) — official Remotion skills (best practices, captions, rendering, studio, license)
- [dickwu/apple-design-skill](https://github.com/dickwu/apple-design-skill) — design review and accessibility/contrast rigour

Install one the same way: `npx skills add <owner>/<repo>`. More at [skills.sh](https://skills.sh) and the [Remotion docs](https://www.remotion.dev/docs).
