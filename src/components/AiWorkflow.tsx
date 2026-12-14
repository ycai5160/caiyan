"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Green hero card interior (AI 工作流).
 * Figma: default 536:2943, hover 572:1091.
 *
 * Two states:
 *   • Rest  — Frame accent + screenshot on the right; a wide 108px terminal
 *     window sits on the left showing 15 syntax pills.
 *   • Hover — Frame + screenshot stay put; only the terminal narrows from
 *     108px → 60px (right edge pulls in, left stays anchored). The visible
 *     result is more of the screenshot getting uncovered as the terminal
 *     collapses to a sidebar.
 *
 * Trigger: mouseenter/mouseleave on the closest `[data-core-card]` ancestor —
 * same pattern PaperStack and DesignPreview use.
 */
const EASE = "720ms linear";
const TERM_WIDTH_REST = 108;
const TERM_WIDTH_HOVER = 60;
// Terminal collapses by 48px; the frame's hairline + glow tracks the shrinking
// right edge, so it slides the same distance left in sync.
const HAIRLINE_SHIFT = TERM_WIDTH_REST - TERM_WIDTH_HOVER;

export default function AiWorkflow({
  state,
}: {
  /** Force a state (for the /system preview page). Omit to bind to mouse hover on the closest `[data-core-card]`. */
  state?: "rest" | "hover";
  /** Accepted for shared visual typing; AiWorkflow has no multi-phase progression, so this is a no-op. */
  playSequence?: boolean;
} = {}) {
  const [hovered, setHovered] = useState(false);
  const anchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state !== undefined) return;
    const card = anchorRef.current?.closest<HTMLElement>("[data-core-card]");
    if (!card) return;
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

  return (
    <div
      ref={anchorRef}
      style={{ position: "absolute", top: 98, left: -57, width: 191, height: 190 }}
    >
      {/* Frame accent — vertical gradient stroke + two blurred radial-
          gradient ellipses that create the soft green atmosphere. Inlined
          so the feGaussianBlur filters and clip-path render reliably
          (browsers sanitize these when SVG is loaded via <img>). Flipped
          horizontally so the stroke + ellipses hug the right edge.
          Rendered LAST so the glow washes over the terminal (matches
          Figma's DOM order: terminal → image → frame on top). */}
      <svg
        width={191}
        height={190}
        viewBox="0 0 191 190"
        fill="none"
        aria-hidden
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          display: "block",
          transform: isHovered
            ? `translateX(-${HAIRLINE_SHIFT}px) scaleX(-1)`
            : "scaleX(-1)",
          transition: `transform ${EASE}`,
          pointerEvents: "none",
          zIndex: 2,
        }}
      >
        <defs>
          <filter
            id="aiw-frame-blur-a"
            x="-143.862"
            y="-30.9499"
            width="288.196"
            height="252.16"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur stdDeviation="30" />
          </filter>
          <filter
            id="aiw-frame-blur-b"
            x="-66.4335"
            y="-10.6275"
            width="130.388"
            height="219.161"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur stdDeviation="8.35" />
          </filter>
          <linearGradient
            id="aiw-frame-stroke"
            x1="1.5"
            y1="0"
            x2="1.5"
            y2="195"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#14AE5C" stopOpacity="0" />
            <stop offset="0.317307" stopColor="#14AE5C" />
            <stop offset="0.658653" stopColor="#14AE5C" />
            <stop offset="1" stopColor="#14AE5C" stopOpacity="0" />
          </linearGradient>
          <radialGradient
            id="aiw-frame-radial-a"
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(0.236198 95.1301) rotate(90) scale(66.0766 84.1006)"
          >
            <stop offset="0.442307" stopColor="#0B934B" />
            <stop offset="1" stopColor="#E2E3E2" stopOpacity="0" />
          </radialGradient>
          <radialGradient
            id="aiw-frame-radial-b"
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(-1.2394 98.9529) rotate(90) scale(92.8857 48.4836)"
          >
            <stop stopColor="#00632E" />
            <stop offset="0.937499" stopColor="#E2E3E2" stopOpacity="0" />
          </radialGradient>
          <clipPath id="aiw-frame-clip">
            <rect width="191" height="190" fill="white" />
          </clipPath>
        </defs>
        <g clipPath="url(#aiw-frame-clip)">
          {/* Vertical gradient hairline at x=1, fading in/out top and bottom */}
          <path
            d="M1 0V195"
            stroke="url(#aiw-frame-stroke)"
            strokeWidth="2"
          />
          {/* Soft outer green glow — heavy blur, wider spread */}
          <g filter="url(#aiw-frame-blur-a)">
            <ellipse
              cx="0.236196"
              cy="95.1301"
              rx="84.1006"
              ry="66.0766"
              transform="rotate(0.721321 0.236196 95.1301)"
              fill="url(#aiw-frame-radial-a)"
              fillOpacity="0.8"
            />
          </g>
          {/* Deeper vertical glow — tight blur, taller ellipse */}
          <g filter="url(#aiw-frame-blur-b)">
            <ellipse
              cx="-1.2394"
              cy="98.9529"
              rx="48.4836"
              ry="92.8857"
              transform="rotate(0.721321 -1.2394 98.9529)"
              fill="url(#aiw-frame-radial-b)"
            />
          </g>
        </g>
      </svg>

      {/* Screenshot — 145×132, sitting just past the frame's right edge.
          Stays anchored in both states — only the terminal width animates. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/hero/workflow-screenshot.png"
        alt=""
        aria-hidden
        loading="eager"
        fetchPriority="high"
        decoding="async"
        style={{
          position: "absolute",
          top: 27,
          left: 130,
          width: 145,
          height: 132,
          objectFit: "cover",
          borderTopRightRadius: 4,
          borderBottomRightRadius: 4,
          display: "block",
        }}
      />

      {/* Terminal — left edge stays put; width contracts from 108 → 60 on
          hover so it appears to fold in from the right. */}
      <Terminal hovered={isHovered} />
    </div>
  );
}

// ── Terminal ───────────────────────────────────────────────────────────────
// Each pill is positioned within the code area's inline-grid (Figma treats
// every pill as `col-1 row-1` and offsets it via ml/mt). Kept as absolute
// positions here — same visual outcome, simpler to read.
const PILLS: { top: number; left: number; w: number; c: string }[] = [
  { top: 0,   left: 1,  w: 35, c: "#7fed93" },
  { top: 11,  left: 6,  w: 49, c: "#ececec" },
  { top: 11,  left: 59, w: 18, c: "#86c3ff" },
  { top: 11,  left: 81, w: 50, c: "#ececec" },
  { top: 23,  left: 23, w: 28, c: "#ff888e" },
  { top: 36,  left: 23, w: 49, c: "#86c3ff" },
  { top: 48,  left: 5,  w: 27, c: "#ececec" },
  { top: 61,  left: 5,  w: 36, c: "#ececec" },
  { top: 61,  left: 45, w: 18, c: "#86c3ff" },
  { top: 61,  left: 67, w: 29, c: "#ececec" },
  { top: 73,  left: 22, w: 38, c: "#ff888e" },
  { top: 86,  left: 23, w: 26, c: "#86c3ff" },
  { top: 99,  left: 4,  w: 26, c: "#ececec" },
  { top: 111, left: 0,  w: 25, c: "#7fed93" },
  { top: 111, left: 29, w: 44, c: "#ff888e" },
];

function Terminal({ hovered }: { hovered: boolean }) {
  return (
    <div
      style={{
        position: "absolute",
        top: 26,
        left: 82,
        width: hovered ? TERM_WIDTH_HOVER : TERM_WIDTH_REST,
        background: "#155231",
        borderTopLeftRadius: 4,
        borderBottomLeftRadius: 4,
        paddingTop: 1,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        transition: `width ${EASE}`,
      }}
    >
      {/* Traffic-light header — 3 mac-style dots */}
      <div style={{ width: 24, height: 12, position: "relative" }}>
        <svg
          width="24"
          height="12"
          viewBox="0 0 24 12"
          aria-hidden
          style={{ display: "block" }}
        >
          <circle cx="6" cy="6" r="2" fill="#FA3B4A" />
          <circle cx="12" cy="6" r="2" fill="#FFC502" />
          <circle cx="18" cy="6" r="2" fill="#43CA5B" />
        </svg>
      </div>

      {/* Code area — line-numbers · divider · syntax pills */}
      <div
        style={{
          background: "linear-gradient(to top, #ffffff 0%, #deffed 100%)",
          padding: 6,
          display: "flex",
          gap: 4,
          alignItems: "flex-start",
          overflow: "hidden",
        }}
      >
        {/* Line numbers — column of 10 grey dots */}
        <svg
          width="4"
          height="112"
          viewBox="0 0 4 112"
          aria-hidden
          style={{ display: "block", flexShrink: 0 }}
        >
          {[2, 14, 26, 38, 50, 62, 74, 86, 98, 110].map((cy) => (
            <circle key={cy} cx="2" cy={cy} r="2" fill="#ECECEC" />
          ))}
        </svg>

        {/* Divider */}
        <div
          style={{
            width: 1,
            height: 115,
            background: "rgba(217,217,217,0.2)",
            flexShrink: 0,
          }}
        />

        {/* Syntax pills — 15 rounded chits in a fixed-height column. The
            pills are laid out at their default (wide) coordinates; the
            outer terminal's `overflow: hidden` clips them off the right as
            the terminal narrows on hover. */}
        <div style={{ position: "relative", flex: 1, height: 117 }}>
          {PILLS.map((p, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                top: p.top,
                left: p.left,
                width: p.w,
                height: 6,
                borderRadius: 18,
                background: p.c,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
