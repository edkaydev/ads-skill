/**
 * Soko Ad Template — 15 s · 450 frames · 30 fps · one file for 9:16, 1:1 and 16:9.
 *
 * Drop-in starter for Soko platform ads, built on Soko's 15-second reference ad. Five beats:
 *   1. Pain      — "Stop saying 'inbox for price.'" (chat bubbles blown away)
 *   2. Turn      — phone storefront fills with products ("Your store. In minutes.")
 *   3. Order     — tap the lime pill, a WhatsApp order card flies in ("Tap. Order. Done.")
 *   4. Proof     — themes cycle + a proof pill ("0% commission." / "Your brand. Your rules.")
 *   5. Lockup    — official mark + Soko wordmark + CTA pill + URL + tagline
 *
 * How to use (see references/video-production.md):
 *   1. Copy this file to <remotion-project>/src/ads/SokoAdTemplate.tsx
 *   2. Put the official mark at public/assets/img/logo/soko-mark.png
 *      (copy from skills/soko-ads/assets/soko-mark.png).
 *   3. Put product photos at public/assets/img/ads/product-1.jpg … or pass
 *      `products` as defaultProps with your own paths.
 *   4. Edit COPY / COLORS / THEMES / CHATS below. Keep facts traceable to the brief
 *      or references/facts.md — never invent prices or claims.
 *   5. Register in src/Root.tsx for the formats you need (see below) and render.
 *
 * Registration example:
 *   import { SokoAdTemplate, SOKO_TEMPLATE_FRAMES } from "./ads/SokoAdTemplate";
 *   <Composition id="SokoTrialVertical"  component={SokoAdTemplate} durationInFrames={SOKO_TEMPLATE_FRAMES} fps={30} width={1080} height={1920} />
 *   <Composition id="SokoTrialSquare"    component={SokoAdTemplate} durationInFrames={SOKO_TEMPLATE_FRAMES} fps={30} width={1080} height={1080} />
 *   <Composition id="SokoTrialLandscape" component={SokoAdTemplate} durationInFrames={SOKO_TEMPLATE_FRAMES} fps={30} width={1920} height={1080} />
 *
 * Audio is a silent bed by default. Put a cleared music bed, per-scene VO clips
 * and SFX under public/assets/audio/ads/ (and public/assets/sfx/), set
 * AUDIO_ENABLED = true and adjust the file names in AUDIO. Measure the final mix
 * and normalise to −14 LUFS / TP −1.5 dBTP before publishing.
 */
import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TransitionSeries, linearTiming, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadPacifico } from "@remotion/google-fonts/Pacifico";

/* ------------------------------- Brand fonts -------------------------------- */

const inter = loadInter("normal", { weights: ["400", "600", "700", "800"], subsets: ["latin"] });
const montserrat = loadMontserrat("normal", { weights: ["600", "700", "800"], subsets: ["latin"] });
const pacifico = loadPacifico("normal", { weights: ["400"], subsets: ["latin"] });

const FONT_STACK = `${inter.fontFamily}, Arial, Helvetica, sans-serif`;
const MONTSERRAT_STACK = `${montserrat.fontFamily}, ${inter.fontFamily}, Arial, sans-serif`;
const PACIFICO_STACK = `${pacifico.fontFamily}, cursive`;

/* ------------------------------ Brand palette ------------------------------- */

const COLORS = {
  bg: "#0b100c",
  panel: "#141b15",
  panelRaised: "#1e2b1a",
  brand: "#63b968",
  lime: "#a3e635",
  wa: "#25d366",
  white: "#f7f9f4",
  muted: "#9aa79b",
  line: "rgba(247,249,244,0.14)",
};

const LOGO_PATH = "assets/img/logo/soko-mark.png";

/* ------------------------------ Timeline (15 s) ----------------------------- */

export const SOKO_TEMPLATE_FPS = 30;
export const SOKO_TEMPLATE_SECONDS = 15;
export const SOKO_TEMPLATE_FRAMES = 450;

const TRANSITION = 15;
const DUR = [102, 102, 102, 102, 102]; // 5 × 102 − 4 × 15 = 450
const STARTS = DUR.reduce<number[]>(
  (acc, _d, i) => [...acc, i === 0 ? 0 : acc[i - 1] + DUR[i - 1] - TRANSITION],
  [],
);

/* ---------------------------------- Copy ------------------------------------ */
/* Edit these for each campaign. One accent word per headline (lime). */

const COPY = {
  hook: {
    lines: [{ text: "STOP SAYING" }, { text: '"INBOX FOR PRICE."', accent: true }],
  },
  store: {
    lines: [{ text: "YOUR STORE." }, { text: "IN MINUTES.", accent: true }],
    sub: "No code needed.",
  },
  order: {
    lines: [{ text: "TAP. ORDER." }, { text: "DONE.", accent: true }],
    pill: "Order on WhatsApp",
    waLabel: "WHATSAPP",
    cardTitle: "New order",
    captionLead: "Share your link. ",
    captionAccent: "Get orders on WhatsApp.",
  },
  proof: {
    pill: "0% COMMISSION",
    line: "Your brand. Your rules.",
  },
  outro: {
    cta: "Start Selling",
    url: "getsoko.co",
    tagline: "Sell Without the Chaos",
  },
};

const CHATS = [
  { text: "Price?", x: 6, y: 10, r: -4 },
  { text: "Is this available?", x: 42, y: 20, r: 3 },
  { text: "Send pic", x: 12, y: 34, r: 2 },
  { text: "Last price?", x: 50, y: 44, r: -3 },
  { text: "Do you deliver?", x: 20, y: 56, r: 4 },
  { text: "Location pls", x: 55, y: 66, r: -2 },
];

export type SokoProduct = { name: string; price: string; img: string };

/** Demo products — replace with the campaign's real, traced product facts. */
export const DEMO_PRODUCTS: SokoProduct[] = [
  { name: "Wings Platter", price: "UGX 35,000", img: "assets/img/ads/product-1.jpg" },
  { name: "Tenders & Fries", price: "UGX 28,000", img: "assets/img/ads/product-2.jpg" },
  { name: "Family Basket", price: "UGX 60,000", img: "assets/img/ads/product-3.jpg" },
];

const THEMES = [
  { name: "Vogue", desc: "Fashion & beauty", bg: "#f5f1ea", fg: "#17130e", font: "Georgia, serif" },
  { name: "Circuit", desc: "Phones & gadgets", bg: "#101318", fg: "#7dd3fc", font: "monospace" },
  { name: "Feast", desc: "Food & takeaways", bg: "#2b0a12", fg: "#ffb347", font: MONTSERRAT_STACK },
];

/* ---------------------------------- Audio ----------------------------------- */

const AUDIO_ENABLED = false;
const AUDIO = {
  music: "assets/audio/ads/bed.wav",
  vo: ["assets/audio/ads/vo1.wav", "assets/audio/ads/vo2.wav", "assets/audio/ads/vo3.wav", "assets/audio/ads/vo4.wav", "assets/audio/ads/vo5.wav"],
  click: "assets/sfx/1 Click Mouse.wav",
  whoosh: "assets/sfx/Fast Whoosh.wav",
  impact: "assets/sfx/Deep Hit.wav",
};

/* --------------------------------- Helpers ---------------------------------- */

const EASE_OUT = Easing.out(Easing.cubic);

const useS = () => {
  const { width, height } = useVideoConfig();
  return Math.min(width, height) / 1080;
};

const parseAmount = (price: string): number => Number(price.replace(/[^\d]/g, "")) || 0;
const currencyPrefix = (price: string): string => price.replace(/[\d,.\s]+$/g, "");
const formatAmount = (n: number): string => n.toLocaleString("en-US");

const Headline: React.FC<{
  lines: { text: string; accent?: boolean }[];
  size?: number;
  delay0?: number;
  align?: "left" | "center";
}> = ({ lines, size = 74, delay0 = 8, align = "left" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = useS();
  return (
    <div style={{ textAlign: align, fontFamily: MONTSERRAT_STACK }}>
      {lines.map((l, i) => {
        const delay = delay0 + i * 11;
        const p = spring({ frame: frame - delay, fps, config: { damping: 15, stiffness: 115 } });
        const op = interpolate(frame, [delay, delay + 9], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <div
            key={l.text}
            style={{
              fontSize: size * s,
              fontWeight: 800,
              letterSpacing: "-0.02em",
              lineHeight: 1.04,
              color: l.accent ? COLORS.lime : COLORS.white,
              opacity: op,
              transform: `translateY(${(1 - p) * 34 * s}px)`,
            }}
          >
            {l.text}
          </div>
        );
      })}
    </div>
  );
};

const SokoLockup: React.FC<{ mark?: number; word?: number }> = ({ mark = 54, word = 54 }) => {
  const s = useS();
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 * s }}>
      <Img src={staticFile(LOGO_PATH)} style={{ width: mark * s, height: mark * s }} />
      <span style={{ fontFamily: PACIFICO_STACK, fontSize: word * s, color: COLORS.white, lineHeight: 1 }}>Soko</span>
    </div>
  );
};

/* --------------------------------- Scene 1 ---------------------------------- */

const ChaosScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const s = useS();
  const landscape = width > height;
  const tall = height / width >= 1.4; // 9:16 story — leave room for platform UI
  const exitStart = 66;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 30% 20%, #16241a 0%, ${COLORS.bg} 60%)`, overflow: "hidden" }}>
      <AbsoluteFill>
        {CHATS.map((c, i) => {
          const delay = 5 + i * 8;
          const p = spring({ frame: frame - delay, fps, config: { damping: 11, stiffness: 160 } });
          const out = interpolate(frame, [exitStart + i * 3, exitStart + 16 + i * 3], [0, -420 * s], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.in(Easing.cubic),
          });
          const opOut = interpolate(frame, [exitStart + i * 3, exitStart + 14 + i * 3], [1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <div
              key={c.text}
              style={{
                position: "absolute",
                left: `${c.x}%`,
                top: `${c.y}%`,
                backgroundColor: i % 2 ? "#20291f" : "#26321f",
                border: `1.5px solid ${i % 2 ? COLORS.line : "rgba(163,230,53,0.35)"}`,
                color: COLORS.white,
                fontFamily: MONTSERRAT_STACK,
                fontWeight: 700,
                fontSize: 30 * s,
                padding: `${12 * s}px ${20 * s}px`,
                borderRadius: 22 * s,
                opacity: p * opOut,
                transform: `scale(${0.5 + p * 0.5}) rotate(${c.r + Math.sin(frame * 0.1 + i) * 1.5}deg) translateX(${out}px)`,
                boxShadow: "0 18px 44px rgba(0,0,0,0.45)",
              }}
            >
              {c.text}
            </div>
          );
        })}
      </AbsoluteFill>
      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: (landscape ? 80 : tall ? 300 : 120) * s, paddingLeft: 64 * s, paddingRight: 64 * s, textAlign: "center" }}>
        <div
          style={{
            opacity: interpolate(frame, [58, 72], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <Headline align="center" lines={COPY.hook.lines} size={64} delay0={58} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* --------------------------------- Scene 2 ---------------------------------- */

const StoreScene: React.FC<{ products: SokoProduct[] }> = ({ products }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const s = useS();
  const landscape = width > height;
  const phoneIn = spring({ frame: frame - 6, fps, config: { damping: 14, stiffness: 100 } });

  const phone = (
    <div
      style={{
        width: 420 * s,
        height: 720 * s,
        borderRadius: 52 * s,
        border: `${6 * s}px solid #2b352c`,
        backgroundColor: "#10160f",
        overflow: "hidden",
        transform: `translateY(${(1 - phoneIn) * 120 * s}px) rotate(-1.5deg)`,
        opacity: phoneIn,
        boxShadow: "0 40px 100px rgba(0,0,0,0.55)",
        flexShrink: 0,
      }}
    >
      <div style={{ padding: `${22 * s}px ${24 * s}px`, borderBottom: `1px solid ${COLORS.line}` }}>
        <SokoLockup mark={46} word={46} />
        <div
          style={{
            marginTop: 16 * s,
            height: 14 * s,
            width: "62%",
            borderRadius: 7 * s,
            backgroundColor: COLORS.lime,
            transform: `scaleX(${interpolate(frame, [20, 38], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
            transformOrigin: "left",
          }}
        />
        <div style={{ marginTop: 10 * s, height: 11 * s, width: "42%", borderRadius: 6 * s, backgroundColor: "rgba(247,249,244,0.25)" }} />
      </div>
      <div style={{ padding: `${18 * s}px ${24 * s}px`, display: "flex", flexDirection: "column", gap: 16 * s }}>
        {products.slice(0, 3).map((prod, i) => {
          const delay = 26 + i * 14;
          const p = spring({ frame: frame - delay, fps, config: { damping: 15, stiffness: 120 } });
          return (
            <div
              key={prod.name}
              style={{
                display: "flex",
                gap: 14 * s,
                alignItems: "center",
                backgroundColor: COLORS.panel,
                border: `1px solid ${COLORS.line}`,
                borderRadius: 18 * s,
                padding: 12 * s,
                opacity: p,
                transform: `translateY(${(1 - p) * 44 * s}px)`,
              }}
            >
              <Img src={staticFile(prod.img)} style={{ width: 74 * s, height: 74 * s, borderRadius: 12 * s, objectFit: "cover" }} />
              <div>
                <div style={{ fontFamily: MONTSERRAT_STACK, fontWeight: 700, fontSize: 21 * s, color: COLORS.white }}>{prod.name}</div>
                <div style={{ fontFamily: MONTSERRAT_STACK, fontWeight: 800, fontSize: 20 * s, color: COLORS.lime, marginTop: 4 * s }}>{prod.price}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const copy = (
    <div>
      <Headline lines={COPY.store.lines} size={82} delay0={10} />
      <div
        style={{
          fontFamily: MONTSERRAT_STACK,
          fontSize: 27 * s,
          fontWeight: 600,
          color: COLORS.muted,
          marginTop: 18 * s,
          opacity: interpolate(frame, [34, 48], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        {COPY.store.sub}
      </div>
    </div>
  );

  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 70% 30%, #1a2b18 0%, ${COLORS.bg} 62%)`, overflow: "hidden" }}>
      <AbsoluteFill
        style={
          landscape
            ? { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 90 * s, padding: "0 9%" }
            : { flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 44 * s, padding: "0 8%" }
        }
      >
        {copy}
        {phone}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* --------------------------------- Scene 3 ---------------------------------- */

const OrderScene: React.FC<{ products: SokoProduct[] }> = ({ products }) => {
  const frame = useCurrentFrame();
  const { height, width } = useVideoConfig();
  const s = useS();
  const landscape = width > height;
  const tall = height / width >= 1.4; // 9:16 story — leave room for platform UI
  const tapT = interpolate(frame, [16, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const flyT = interpolate(frame, [34, 62], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  const first = products[0] ?? DEMO_PRODUCTS[0];
  const second = products[1] ?? DEMO_PRODUCTS[1];
  const total = parseAmount(first.price) * 2 + parseAmount(second.price);
  const totalLabel = `${currencyPrefix(first.price)} ${formatAmount(total)}`.trim();

  const orderCard = (
    <div
      style={{
        backgroundColor: COLORS.panelRaised,
        border: `2px solid ${COLORS.wa}`,
        borderRadius: 20 * s,
        padding: `${18 * s}px ${22 * s}px`,
        fontFamily: MONTSERRAT_STACK,
        color: COLORS.white,
        width: 330 * s,
        boxShadow: "0 24px 60px rgba(0,0,0,0.5)",
      }}
    >
      <div style={{ fontWeight: 800, fontSize: 22 * s, color: COLORS.wa }}>{COPY.order.cardTitle}</div>
      <div style={{ fontSize: 20 * s, marginTop: 10 * s, lineHeight: 1.5 }}>
        2× {first.name}
        <br />
        1× {second.name}
        <br />
        <span style={{ color: COLORS.lime, fontWeight: 800 }}>Total: {totalLabel}</span>
      </div>
    </div>
  );

  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 25% 70%, #14261a 0%, ${COLORS.bg} 60%)`, overflow: "hidden" }}>
      <AbsoluteFill
        style={
          landscape
            ? { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 70 * s, padding: "0 8%" }
            : { flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 40 * s, padding: "0 8%", paddingBottom: (tall ? 150 : 120) * s }
        }
      >
        <div style={{ position: "relative", textAlign: "center" }}>
          <Headline lines={COPY.order.lines} size={76} delay0={6} align="center" />
          <div style={{ position: "relative", width: 380 * s, marginTop: 30 * s }}>
            <Img
              src={staticFile(first.img)}
              style={{ width: "100%", height: 240 * s, objectFit: "cover", borderRadius: 22 * s, border: `1px solid ${COLORS.line}` }}
            />
            {[0, 1].map((ring) => (
              <div
                key={ring}
                style={{
                  position: "absolute",
                  right: 60 * s,
                  bottom: 54 * s,
                  width: (30 + tapT * 90) * s,
                  height: (30 + tapT * 90) * s,
                  marginRight: -((30 + tapT * 90) * s) / 2 + 15 * s,
                  marginBottom: -((30 + tapT * 90) * s) / 2 + 15 * s,
                  borderRadius: "50%",
                  border: `${3 * s}px solid ${COLORS.lime}`,
                  opacity: (1 - tapT) * (ring === 0 ? 1 : 0.5),
                }}
              />
            ))}
            <div
              style={{
                marginTop: 16 * s,
                backgroundColor: COLORS.lime,
                color: COLORS.bg,
                fontFamily: MONTSERRAT_STACK,
                fontWeight: 800,
                fontSize: 23 * s,
                padding: `${13 * s}px 0`,
                borderRadius: 14 * s,
                textAlign: "center",
                transform: `scale(${1 - Math.sin(Math.min(1, Math.max(0, (frame - 12) / 10)) * Math.PI) * 0.05})`,
              }}
            >
              {COPY.order.pill}
            </div>
          </div>
        </div>

        <div
          style={{
            opacity: flyT,
            transform: `translate(${(1 - flyT) * -160 * s}px, ${(1 - flyT) * 60 * s}px) scale(${0.7 + flyT * 0.3}) rotate(${(1 - flyT) * -6}deg)`,
            transformOrigin: "left center",
          }}
        >
          <div style={{ fontFamily: MONTSERRAT_STACK, fontWeight: 800, fontSize: 21 * s, color: COLORS.wa, marginBottom: 14 * s, letterSpacing: "0.18em" }}>
            {COPY.order.waLabel}
          </div>
          {orderCard}
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: (landscape ? 60 : tall ? 280 : 44) * s, paddingLeft: 64 * s, paddingRight: 64 * s }}>
        <div
          style={{
            fontFamily: MONTSERRAT_STACK,
            fontWeight: 800,
            fontSize: (tall || landscape ? 40 : 36) * s,
            color: COLORS.white,
            textAlign: "center",
            opacity: interpolate(frame, [58, 72], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          {COPY.order.captionLead}
          <span style={{ color: COLORS.lime }}>{COPY.order.captionAccent}</span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* --------------------------------- Scene 4 ---------------------------------- */

const ThemesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = useS();
  const active = Math.min(THEMES.length - 1, Math.floor(Math.max(0, frame - 10) / 24));
  const badgeP = spring({ frame: frame - 66, fps, config: { damping: 12, stiffness: 130 } });

  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 30%, #18281a 0%, ${COLORS.bg} 65%)`, overflow: "hidden" }}>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div style={{ position: "relative", width: 520 * s, height: 360 * s }}>
          {THEMES.map((t, i) => {
            const isActive = i === active;
            const p = spring({ frame: frame - (10 + i * 24), fps, config: { damping: 15, stiffness: 120 } });
            return (
              <div
                key={t.name}
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundColor: t.bg,
                  borderRadius: 26 * s,
                  opacity: p * (isActive ? 1 : 0.35),
                  transform: `scale(${isActive ? 1 : 0.88}) translateY(${(i - active) * 26 * s}px) rotate(${(i - active) * -3}deg)`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 34px 80px rgba(0,0,0,0.5)",
                }}
              >
                <div style={{ fontFamily: t.font, fontWeight: 800, fontSize: 64 * s, color: t.fg }}>{t.name}</div>
                <div style={{ fontFamily: MONTSERRAT_STACK, fontSize: 23 * s, color: t.fg, opacity: 0.75, marginTop: 10 * s }}>{t.desc}</div>
              </div>
            );
          })}
        </div>
        <div
          style={{
            marginTop: 44 * s,
            backgroundColor: COLORS.lime,
            color: COLORS.bg,
            fontFamily: MONTSERRAT_STACK,
            fontWeight: 800,
            fontSize: 40 * s,
            padding: `${14 * s}px ${34 * s}px`,
            borderRadius: 999 * s,
            opacity: badgeP,
            transform: `scale(${0.6 + badgeP * 0.4})`,
          }}
        >
          {COPY.proof.pill}
        </div>
        <div
          style={{
            fontFamily: MONTSERRAT_STACK,
            fontWeight: 700,
            fontSize: 34 * s,
            color: COLORS.white,
            marginTop: 24 * s,
            opacity: interpolate(frame, [72, 86], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          {COPY.proof.line}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* --------------------------------- Scene 5 ---------------------------------- */

const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = useS();
  const pop = spring({ frame: frame - 4, fps, config: { damping: 13, stiffness: 110 } });
  const pulse = 1 + Math.sin(frame * 0.14) * 0.045;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 38%, #1d3319 0%, ${COLORS.bg} 62%)`, overflow: "hidden" }}>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center" }}>
        <div style={{ transform: `scale(${0.7 + pop * 0.3})`, opacity: pop }}>
          <Img src={staticFile(LOGO_PATH)} style={{ width: 170 * s, height: 170 * s }} />
        </div>
        <div
          style={{
            fontFamily: PACIFICO_STACK,
            fontSize: 130 * s,
            color: COLORS.white,
            lineHeight: 1.05,
            marginTop: 6 * s,
            opacity: interpolate(frame, [10, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          Soko
        </div>
        <div
          style={{
            marginTop: 30 * s,
            backgroundColor: COLORS.lime,
            color: COLORS.bg,
            fontFamily: MONTSERRAT_STACK,
            fontWeight: 800,
            fontSize: 34 * s,
            padding: `${16 * s}px ${44 * s}px`,
            borderRadius: 999 * s,
            transform: `scale(${pulse})`,
            opacity: interpolate(frame, [20, 34], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            boxShadow: `0 0 ${46 * s}px rgba(163,230,53,0.45)`,
          }}
        >
          {COPY.outro.cta}
        </div>
        <div
          style={{
            fontFamily: MONTSERRAT_STACK,
            fontWeight: 700,
            fontSize: 30 * s,
            color: COLORS.lime,
            marginTop: 26 * s,
            opacity: interpolate(frame, [28, 42], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          {COPY.outro.url}
        </div>
        <div
          style={{
            fontFamily: MONTSERRAT_STACK,
            fontWeight: 600,
            fontSize: 24 * s,
            color: COLORS.muted,
            marginTop: 12 * s,
            opacity: interpolate(frame, [36, 50], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          {COPY.outro.tagline}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------------------------------- Audio ----------------------------------- */

const SokoAudio: React.FC = () => (
  <>
    <Sequence durationInFrames={SOKO_TEMPLATE_FRAMES}>
      <Audio src={staticFile(AUDIO.music)} volume={0.38} />
    </Sequence>
    {STARTS.map((st, i) => (
      <Sequence key={AUDIO.vo[i]} from={st + 4} durationInFrames={DUR[i] - 4}>
        <Audio src={staticFile(AUDIO.vo[i])} volume={0.95} />
      </Sequence>
    ))}
    {[5, 13, 21, 29, 37, 45].map((f) => (
      <Sequence key={`click-a-${f}`} from={f} durationInFrames={9}>
        <Audio src={staticFile(AUDIO.click)} volume={0.55} />
      </Sequence>
    ))}
    <Sequence from={66} durationInFrames={22}>
      <Audio src={staticFile(AUDIO.whoosh)} volume={0.4} />
    </Sequence>
    <Sequence from={STARTS[2] + 52} durationInFrames={20}>
      <Audio src={staticFile(AUDIO.impact)} volume={0.35} />
    </Sequence>
    <Sequence from={STARTS[4]} durationInFrames={30}>
      <Audio src={staticFile(AUDIO.impact)} volume={0.3} />
    </Sequence>
  </>
);

/* ------------------------------- Composition -------------------------------- */

export type SokoAdTemplateProps = {
  /** Override the demo products (paths are relative to public/, used via staticFile). */
  products?: SokoProduct[];
};

export const SokoAdTemplate: React.FC<SokoAdTemplateProps> = ({ products = DEMO_PRODUCTS }) => (
  <AbsoluteFill style={{ backgroundColor: COLORS.bg, fontFamily: FONT_STACK, overflow: "hidden" }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={DUR[0]}>
        <ChaosScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={springTiming({ durationInFrames: TRANSITION, config: { damping: 200 } })}
      />
      <TransitionSeries.Sequence durationInFrames={DUR[1]}>
        <StoreScene products={products} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming({ durationInFrames: TRANSITION, config: { damping: 200 } })}
      />
      <TransitionSeries.Sequence durationInFrames={DUR[2]}>
        <OrderScene products={products} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-left" })}
        timing={linearTiming({ durationInFrames: TRANSITION })}
      />
      <TransitionSeries.Sequence durationInFrames={DUR[3]}>
        <ThemesScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming({ durationInFrames: TRANSITION, config: { damping: 200 } })}
      />
      <TransitionSeries.Sequence durationInFrames={DUR[4]}>
        <OutroScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    {AUDIO_ENABLED ? <SokoAudio /> : null}
  </AbsoluteFill>
);
