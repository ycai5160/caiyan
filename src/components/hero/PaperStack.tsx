"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Three overlapping paper illustrations for the purple hero card.
 * Figma: Paper01 (421:643) · Paper02 (424:933) · Paper03 (424:869).
 *
 * Two states drive the animation:
 *   • Rest (Default 428:178) — papers stacked & tilted (-6°, +9°, -2°).
 *   • Hover (439:129)        — papers fan out, straighten up, Paper01 → -4°.
 *
 * Trigger: mouseenter/mouseleave on the closest `[data-core-card]` ancestor
 * (the HeroCard root). Values below are 1:1 with Figma frame coordinates,
 * computed at the 200×240 card the design was authored on.
 */
type PaperState = {
  left: number;
  top: number;
  width: number;
  height: number;
  rotate: number;
};

// All values come from the Figma design context (ml/mt/w/h on each paper
// wrapper). Tops = 60 (heading) + mt. Sizes use Figma's explicit h-[…px] or
// the aspect ratio × width.
const PAPER_STATES: Record<
  "paper03" | "paper02" | "paper01",
  { rest: PaperState; hover: PaperState }
> = {
  paper03: {
    rest:  { left: 36,    top: 136,    width: 115, height: 142, rotate:  -6 },
    hover: { left: 40, top: 90,  width: 115, height: 142,  rotate:  -9 },
  },
  paper02: {
    rest:  { left: 48, top: 148,    width: 115, height: 142,  rotate: 9 },
    hover: { left: 56, top: 110, width: 115, height: 142,  rotate: 17 },
  },
  paper01: {
    rest:  { left: 29,    top: 170, width: 115, height: 142,  rotate: -2 },
    hover: { left: 26, top: 160, width:  115, height: 142,  rotate: -4 },
  },
};

// Ease-out expo — same curve used by the other hero frames.
const EASE = "300ms cubic-bezier(0.68, 0, 0.27, 1.35)";
const PAPER_TRANSITION = `left ${EASE}, top ${EASE}, transform ${EASE}`;

// Slight stagger so the papers fan out from back to front: 03 → 02 → 01.
const PAPER_DELAY: Record<"paper03" | "paper02" | "paper01", number> = {
  paper03: 0,
  paper02: 40,
  paper01: 80,
};

export default function PaperStack({
  state,
}: {
  /** Force a state (for the /system preview page). Omit to bind to mouse hover on the closest `[data-core-card]`. */
  state?: "rest" | "hover";
  /** Accepted for shared visual typing; PaperStack has no multi-phase progression, so this is a no-op. */
  playSequence?: boolean;
} = {}) {
  const [hovered, setHovered] = useState(false);
  const anchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Controlled — skip the hover binding entirely.
    if (state !== undefined) return;

    const card = anchorRef.current?.closest<HTMLElement>("[data-core-card]");
    if (!card) return;
    // Touch devices skip hover — the papers just stay in rest state.
    if (!window.matchMedia("(hover: hover)").matches) return;

    const enter = () => setHovered(true);
    const leave = () => setHovered(false);
    card.addEventListener("mouseenter", enter);
    card.addEventListener("mouseleave", leave);
    return () => {
      card.removeEventListener("mouseenter", enter);
      card.removeEventListener("mouseleave", leave);
    };
  }, [state]);

  const isHovered = state === "hover" || (state === undefined && hovered);

  const style = (key: keyof typeof PAPER_STATES): React.CSSProperties => {
    const s = isHovered ? PAPER_STATES[key].hover : PAPER_STATES[key].rest;
    return {
      position: "absolute",
      left: s.left,
      top: s.top,
      width: s.width,
      height: s.height,
      transform: `rotate(${s.rotate}deg)`,
      transformOrigin: "0 50%",
      transition: PAPER_TRANSITION,
      transitionDelay: `${PAPER_DELAY[key]}ms`,
      // Wrapper size is the Figma frame (paper + shadow padding). Paper vector
      // itself renders at its native 115×142 centered inside — Figma never
      // scales the paper across states, only the frame grows/shrinks.
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    };
  };

  return (
    <div
      className="absolute inset-0"
      style={{
        // Figma mask (547:807): opaque until y=190.909 (= 60 heading + 130.909
        // gradient start), fading to transparent by y=240 (card bottom). Softens
        // where the papers extend off the bottom of the visual area.
        WebkitMaskImage:
          "linear-gradient(to bottom, black 190.909px, transparent 240px)",
        maskImage:
          "linear-gradient(to bottom, black 190.909px, transparent 240px)",
      }}
    >
      {/* Paper03 — back layer */}
      <div ref={anchorRef} style={style("paper03")}>
        <Paper03 />
      </div>

      {/* Paper02 — middle */}
      <div style={style("paper02")}>
        <Paper02 />
      </div>

      {/* Paper01 — front */}
      <div style={style("paper01")}>
        <Paper01 />
      </div>
    </div>
  );
}

// ── Shared visual tokens ───────────────────────────────────────────────────
const PAPER_SHADOW =
  "drop-shadow(-2px 2px 4px rgba(60,0,153,0.13)) drop-shadow(-10px 8px 8px rgba(60,0,153,0.08)) drop-shadow(-25px 20px 14px rgba(60,0,153,0.04))";

const LINE_LIGHT = "#f2e9ff"; // pale purple text line
const LINE_ACCENT = "#e3d1fa"; // slightly deeper accent line

// Plain-paper body path — rounded rect 115×142, 6px corners (used by Paper02).
const PAPER_PLAIN =
  "M6 0 L109 0 Q115 0 115 6 L115 136 Q115 142 109 142 L6 142 Q0 142 0 136 L0 6 Q0 0 6 0 Z";

// Paper01 body path from Figma (Rectangle 70) — 4px rounded corners with the
// top-right diagonally cut for the folded corner.
const PAPER01_BODY =
  "M0 4C0 1.79086 1.79086 0 4 0H71.4898C72.5092 0 73.4902 0.389224 74.2323 1.08816L113.742 38.3003C114.545 39.0562 115 40.1097 115 41.2122V138C115 140.209 113.209 142 111 142H4C1.79086 142 0 140.209 0 138V4Z";

// ── Paper01 — front sheet with cover image + body text ─────────────────────
function Paper01() {
  return (
    <svg
      viewBox="0 0 115 142"
      width={115}
      height={142}
      className="block shrink-0"
      style={{ filter: PAPER_SHADOW, overflow: "visible" }}
      aria-hidden
    >
      <defs>
        <linearGradient
          id="paper01-cover"
          gradientUnits="objectBoundingBox"
          x1="0.85"
          y1="-0.05"
          x2="0.15"
          y2="1.05"
        >
          <stop offset="5.65%" stopColor="#cfd2ff" />
          <stop offset="100%" stopColor="#a766ff" />
        </linearGradient>

        {/* Subtle radial tint across the paper body — F6EEFF core → white */}
        <radialGradient
          id="paper01-body"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="matrix(-108.773 140.76 -114.002 -78.1496 112.5 1.26785)"
        >
          <stop stopColor="#F6EEFF" />
          <stop offset="1" stopColor="white" />
        </radialGradient>

        {/* Fold surface — white → lavender → white to catch light along the crease */}
        <radialGradient
          id="paper01-fold-fill"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="matrix(33.9204 -33.2541 110.025 99.5546 72.8872 39.5572)"
        >
          <stop stopColor="white" />
          <stop offset="0.5728" stopColor="#EAD7FF" />
          <stop offset="0.6622" stopColor="white" />
        </radialGradient>

        {/* Soft purple stroke around the fold's rim */}
        <radialGradient
          id="paper01-fold-stroke"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="matrix(32.3944 -33.4714 35.9705 30.8794 65.8685 45.6429)"
        >
          <stop stopColor="#3C0099" stopOpacity="0.15" />
          <stop offset="1" stopColor="#3C0099" stopOpacity="0" />
        </radialGradient>

        {/* Blur filter for the fold's cast shadow */}
        <filter
          id="paper01-fold-blur"
          x="67.8847"
          y="-3.49967"
          width="51.5829"
          height="47.9844"
          filterUnits="userSpaceOnUse"
        >
          <feGaussianBlur stdDeviation="2.5" />
        </filter>

        {/* Clip everything (content + fold) to the paper's cut-corner shape */}
        <clipPath id="paper01-clip">
          <path d={PAPER01_BODY} />
        </clipPath>
      </defs>

      {/* Paper body */}
      <path d={PAPER01_BODY} fill="url(#paper01-body)" />

      <g clipPath="url(#paper01-clip)">
        {/* Cover image block — top-left quadrant */}
        <rect x="12" y="12" width="39.5" height="45.5" rx="2" fill="url(#paper01-cover)" />

        {/* Short text lines to the right of the cover */}
        <rect x="57" y="12" width="45" height="2.5" rx="1" fill={LINE_LIGHT} />
        <rect x="57" y="20" width="45" height="2.5" rx="1" fill={LINE_LIGHT} />
        <rect x="57" y="34.5" width="45" height="2.5" rx="1" fill={LINE_LIGHT} />
        <rect x="57" y="45" width="35" height="2.5" rx="1" fill={LINE_LIGHT} />
        <rect x="57" y="55" width="45" height="2.5" rx="1" fill={LINE_LIGHT} />

        {/* Body copy lines under the cover, spanning most of the paper width */}
        <rect x="12" y="68" width="91" height="2.5" rx="1" fill={LINE_ACCENT} />
        <rect x="12" y="77.5" width="91" height="2.5" rx="1" fill={LINE_ACCENT} />
        <rect x="12" y="87" width="91" height="2.5" rx="1" fill={LINE_LIGHT} />
        <rect x="12" y="96.5" width="91" height="2.5" rx="1" fill={LINE_LIGHT} />
        <rect x="12" y="106" width="91" height="2.5" rx="1" fill={LINE_LIGHT} />
        <rect x="12" y="115.5" width="60" height="2.5" rx="1" fill={LINE_LIGHT} />

        {/* Fold shadow — soft purple triangle behind the folded corner */}
        <path
          d="M72.8847 39.4847L76.6667 1.50033L114.468 36.5073L72.8847 39.4847Z"
          fill="#3D0E86"
          fillOpacity="0.5"
          filter="url(#paper01-fold-blur)"
        />

        {/* Fold triangle — the folded-down corner's visible underside */}
        <path
          d="M72.8621 -2.21114L117.016 38.867L117.482 39.2996H76.6922C74.345 39.2996 72.4422 37.3968 72.4422 35.0496V-2.60274L72.8621 -2.21114Z"
          fill="url(#paper01-fold-fill)"
          stroke="url(#paper01-fold-stroke)"
          strokeWidth="0.5"
        />
      </g>
    </svg>
  );
}

// ── Paper02 — plain sheet with a fading stack of text lines ────────────────
function Paper02() {
  return (
    <svg
      viewBox="0 0 115 142"
      width={115}
      height={142}
      className="block shrink-0"
      style={{ filter: PAPER_SHADOW, overflow: "visible" }}
      aria-hidden
    >
      <defs>
        {/* Mask that fades the lines from full opacity at top to zero mid-paper */}
        <linearGradient id="paper02-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="60%" stopColor="white" stopOpacity="0.4" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <mask id="paper02-mask">
          <rect x="0" y="0" width="115" height="90" fill="url(#paper02-fade)" />
        </mask>
      </defs>

      <path d={PAPER_PLAIN} fill="white" />

      {/* Stack of text lines masked to fade downward */}
      <g mask="url(#paper02-mask)">
        <rect x="12" y="12" width="91" height="2.5" rx="1" fill={LINE_LIGHT} />
        <rect x="12" y="21" width="91" height="2.5" rx="1" fill={LINE_LIGHT} />
        <rect x="12" y="30" width="91" height="2.5" rx="1" fill={LINE_LIGHT} />
        <rect x="12" y="39" width="91" height="2.5" rx="1" fill={LINE_LIGHT} />
        <rect x="12" y="48" width="91" height="2.5" rx="1" fill={LINE_LIGHT} />
        <rect x="12" y="57" width="91" height="2.5" rx="1" fill={LINE_LIGHT} />
        <rect x="12" y="66" width="91" height="2.5" rx="1" fill={LINE_LIGHT} />
      </g>
    </svg>
  );
}

// Paper03 body path from Figma (Rectangle 69) — plain rounded rect, no fold.
const PAPER03_BODY =
  "M0 4C0 1.79086 1.79086 0 4 0H73.0769L111.005 0.0478C113.212 0.0506 115 1.84061 115 4.04779V39.4769V137.972C115 140.181 113.209 141.972 111 141.972H4C1.79086 141.972 0 140.181 0 137.972V4Z";

// ── Paper03 — sheet with header lines + donut chart + body text ────────────
function Paper03() {
  return (
    <svg
      viewBox="0 0 115 141.972"
      width={115}
      height={141.972}
      className="block shrink-0"
      style={{ filter: PAPER_SHADOW, overflow: "visible" }}
      aria-hidden
    >
      <defs>
        {/* Fade-to-white overlay covers the bottom of the body copy block. */}
        <linearGradient id="paper03-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="white" stopOpacity="0" />
          <stop offset="91.346%" stopColor="white" stopOpacity="1" />
        </linearGradient>
      </defs>

      {/* Paper body — plain rounded rect */}
      <path d={PAPER03_BODY} fill="white" />

      {/* Header lines — short, top-left */}
      <rect x="13.09" y="14" width="32.96" height="2.79" rx="1" fill={LINE_LIGHT} />
      <rect x="13.07" y="21.9" width="32.96" height="2.79" rx="1" fill={LINE_LIGHT} />
      <rect x="13.03" y="36.23" width="41.98" height="2.83" rx="1" fill={LINE_LIGHT} />
      <rect x="13.01" y="46.81" width="41.98" height="2.83" rx="1" fill={LINE_LIGHT} />
      <rect x="13.01" y="56.58" width="90.25" height="2.95" rx="1" fill={LINE_LIGHT} />

      {/* Body copy — 5 lines, will fade to white toward bottom */}
      <g>
        <rect x="13.11" y="67" width="90.5" height="2.9" rx="1" fill={LINE_LIGHT} />
        <rect x="13" y="76.48" width="90.5" height="2.9" rx="1" fill={LINE_LIGHT} />
        <rect x="13" y="85.37" width="90.5" height="2.9" rx="1" fill={LINE_LIGHT} />
        <rect x="13.05" y="95.32" width="90.5" height="2.86" rx="1" fill={LINE_LIGHT} />
        <rect x="13" y="104.92" width="90.5" height="2.9" rx="1" fill={LINE_LIGHT} />
      </g>

      {/* Fade overlay — dissolves the lower text into paper */}
      <rect
        x="2.13"
        y="74.04"
        width="110.74"
        height="55.99"
        fill="url(#paper03-fade)"
      />

      {/* Group 8 donut chart — rotated -45.54° around its center, top-right */}
      <Group8 />
    </svg>
  );
}

/**
 * Group 8 (Figma 424:868) — 3-wedge donut chart in three shades of purple.
 * Wedges are positioned around (24, 21) in a 48×48 viewBox. Frame is 38×38 at
 * paper (62, 11), so the wedge center lands at paper (81, 30) at native scale.
 */
function Group8() {
  // Native scale, no rotation. Translate so wedge center (24, 21) → (81, 30).
  return (
    <g
      transform="translate(57 9)"
      style={{
        filter: "drop-shadow(0 3px 2.5px rgba(65,7,140,0.1))",
      }}
    >
      {/* Ellipse 11 — larger bottom-right wedge */}
      <path
        d="M43 21C43 24.8046 41.8578 28.5216 39.7213 31.6697C37.5847 34.8177 34.5523 37.2519 31.0167 38.6569C27.481 40.0619 23.6049 40.3732 19.8904 39.5502C16.1758 38.7273 12.7939 36.8082 10.1825 34.0413L24 21L43 21Z"
        fill="#EBDBFF"
      />
      {/* Ellipse 12 — left wedge */}
      <path
        d="M10.565 34.435C8.25442 32.1245 6.57881 29.2571 5.70002 26.1099C4.82123 22.9627 4.76896 19.642 5.54825 16.4687C6.32755 13.2953 7.91207 10.3766 10.1488 7.99451C12.3854 5.61238 15.1987 3.84735 18.3167 2.86993L24 21L10.565 34.435Z"
        fill="#FAF6FF"
      />
      {/* Ellipse 13 — top-right wedge */}
      <path
        d="M18.3102 2.87196C21.1801 1.97117 24.2229 1.76466 27.1883 2.26942C30.1536 2.77417 32.9568 3.97577 35.3671 5.77535C37.7774 7.57493 39.7259 9.92107 41.0525 12.6208C42.3791 15.3204 43.0457 18.2965 42.9976 21.3041L24 21L18.3102 2.87196Z"
        fill="#D5C6FF"
      />
    </g>
  );
}
