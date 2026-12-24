# ads-skill

A Claude/agent skill for the **Soko** team and Soko sellers: make ads for Soko (getsoko.co) and for seller shops on Soko — short vertical videos, static posters and carousels, and the ad copy to go with them.

It is written so anyone on the team can point their agent at it and produce their own campaigns. The skill does not ship finished ads — it ships the workflow, brand rules, verified Soko facts, motion guidelines, starters and check scripts.

**New here? Start with [`guide.md`](guide.md)** — the step-by-step guide to making your own ad.

## Install

**Recommended (Claude Code / any Agent Skills-compatible agent):**

```bash
npx skills add edkaydev/ads-skill
```

The repo uses the `skills/<name>/SKILL.md` layout, so this picks up `soko-ads` automatically.

**Manual:** copy `skills/soko-ads/` into your agent's skills folder (for Claude Code: `~/.claude/skills/soko-ads/` or `.claude/skills/soko-ads/` inside a project).

## Use it

Just ask, in your own words:

- "Make a 15-second vertical ad for the 2-month free trial."
- "Make a TikTok ad for my shop — here's my link and my best seller."
- "Write a caption pack for this product:…"
- "Design an Instagram carousel about 0% commission."
- "Make an end-of-year promo for my restaurant's Soko shop."

The skill picks **platform** vs **shop** mode, pulls facts only from your brief or its verified `facts.md`, writes a beat sheet, builds from the starters, runs the checks, and reports what it delivered.

## What's inside `skills/soko-ads/`

| Path | What it gives you |
|---|---|
| `SKILL.md` | The 6-step workflow an agent follows (intake → deliverable → script → produce → verify → deliver) and the rule-zero truth policy |
| `references/facts.md` | Soko facts verified against getsoko.co on 2026-12-25, with a re-verify checklist |
| `references/brand.md` + `assets/brand-tokens.json` | Colours, typography, logo usage, single accent rule, tone of voice |
| `references/ad-formats.md` | Pixel sizes, safe areas, caption character limits, file naming and folder shape |
| `references/story-playbook.md` | 15 s / 30 s / 10 s / 6 s beat-sheet templates, hook bank, CTA bank |
| `references/motion-system.md` | Motion craft: transitions, overlap math, timing, determinism, anti-patterns |
| `references/video-production.md` | Remotion workflow: starter → edit → audio/VO → render → verify |
| `references/static-ads.md` | Poster/card/carousel system and headless-Chrome export recipe |
| `references/copywriting.md` | Copy formulas, per-channel copy-pack templates, character limits, worked example |
| `references/qa-checklist.md` | Truth / brand / motion / technical checks and the delivery-note template |
| `assets/starter/SokoAdTemplate.tsx` | Format-agnostic 15 s Remotion starter (9:16, 1:1, 16:9 from one file) |
| `assets/starter/soko-static-ad.html` | 1080×1350 static-ad starter with `statement` and `product` variants |
| `assets/soko-mark.png` | Official Soko mark |
| `scripts/check-deliverable.sh` | ffprobe-based check: dimensions, fps, duration, codec, audio, loudness |
| `scripts/make-contact-sheet.sh` | Evenly-spaced contact sheet of a rendered MP4 |

## What you need

- **For video:** Node 20.19+ / 22.13+ / 24+, any Remotion 4 project (the skill shows how to scaffold one in two commands). A license is required for teams over 3 people — see [remotion.pro/license](https://www.remotion.pro/license).
- **For static ads:** a Chromium-based browser and its binary path (headless screenshot) — or Remotion `<Still>`.
- **For checks:** `ffmpeg` / `ffprobe` (plus `python3`, used by the check script).

## Ground rules baked in

- No invented facts, prices, ratings, scarcity or guarantees. Soko numbers come from `facts.md` (re-verified when older than ~30 days); seller numbers come from the seller.
- Official mark only, one lime accent (`#a3e635`) on dark green (`#0b100c`), fonts loaded in code.
- No emojis in video frames; no decorative sparkles or stars.
- Platform ads say **Start Selling → getsoko.co**; seller shop ads say **Order on WhatsApp → the shop link**.
- Never claim a render, still or test you didn't actually run.

## Updating the skill

- **Facts changed on getsoko.co?** Edit `references/facts.md` and the date/notes at the top, then commit.
- **New starter or lesson learned?** Put it in `assets/starter/` or the relevant `references/` file and keep `SKILL.md` pointing at it.
- **Brand refresh?** Update `assets/brand-tokens.json`, `references/brand.md` and the token block in `soko-static-ad.html` together.

## Sources & explore more

This skill distils and adapts practice from these public repos. Go to the originals if you want to explore the craft further or install them alongside:

| Source repo | What it gave this skill |
|---|---|
| [LottieFiles/motion-design-skill](https://github.com/LottieFiles/motion-design-skill) | Motion principles: timing, easing, choreography, emotional intent |
| [frankxai/awesome-motion-design-agent-skills](https://github.com/frankxai/awesome-motion-design-agent-skills) | Motion direction, generative-media direction, site-motion standards, the Remotion video-agent workflow |
| [remotion-dev/skills](https://github.com/remotion-dev/skills) | Official Remotion skills: best practices, captions, rendering, studio, license and more |
| [dickwu/apple-design-skill](https://github.com/dickwu/apple-design-skill) | A reference for clear skill packaging and accessibility/contrast rigour |

Install any of them the same way as this skill, e.g. `npx skills add remotion-dev/skills`. Handy extras: [Remotion docs](https://www.remotion.dev/docs), [Remotion license](https://www.remotion.pro/license), [skills CLI / skills.sh](https://skills.sh).

The production workflow and voiceover pipeline were adapted from an internal Remotion template project (no public repo). The Soko mark and brand tokens belong to Soko. Skill text: MIT (see `LICENSE`).
