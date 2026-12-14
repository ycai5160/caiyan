"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Blue hero card interior (交互设计与规范).
 *
 * Two states drive the animation:
 *   • Rest  (Figma 467:516)  — Figma-editor mockup with top button strip,
 *     dev toolbar + colour chits, cursor sitting bottom-left.
 *   • Hover (Figma 548:1953) — top strip slides left off-screen, toolbar
 *     slides right off-screen, a "selected" widget card fades in centre with
 *     4 corner handles, cursor jumps to its bottom-right as if the user just
 *     drag-selected the widget.
 *
 * Trigger: mouseenter/mouseleave on the closest `[data-core-card]` ancestor,
 * matching the pattern PaperStack uses for the purple card.
 */
const ROW_ITEM_SHADOW =
  "0 -44px 12px 0 rgba(0, 40, 127, 0.00), 0 -28px 11px 0 rgba(0, 40, 127, 0.01), 0 -16px 10px 0 rgba(0, 40, 127, 0.03), 0 -7px 7px 0 rgba(0, 40, 127, 0.04), 0 -2px 4px 0 rgba(0, 40, 127, 0.05)";

// Two-step animation. Phase 0: rest. Phase 1: rows slide off + cursor
// travels to the widget's top-left (drag origin). Phase 2: widget grows out
// from that origin as the cursor drags to the bottom-right corner.
const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";
const PHASE_1_MS = 520;
const PHASE_2_MS = 640;

type Phase = 0 | 1 | 2;

export default function DesignPreview({
  state,
  playSequence = false,
}: {
  /** Force a state (for the /system preview page). Omit to bind to mouse hover on the closest `[data-core-card]`. */
  state?: "rest" | "hover";
  /** When true, controlled `state` transitions run the same 0→1→2 phase progression as mouse hover instead of jumping straight to the final phase. */
  playSequence?: boolean;
} = {}) {
  const [internalPhase, setInternalPhase] = useState<Phase>(0);
  const anchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state !== undefined) return;
    const card = anchorRef.current?.closest<HTMLElement>("[data-core-card]");
    if (!card) return;
    if (!window.matchMedia("(hover: hover)").matches) return;

    let timer: ReturnType<typeof setTimeout> | undefined;

    const enter = () => {
      clearTimeout(timer);
      setInternalPhase(1);
      timer = setTimeout(() => setInternalPhase(2), PHASE_1_MS);
    };
    const leave = () => {
      clearTimeout(timer);
      setInternalPhase(1);
      timer = setTimeout(() => setInternalPhase(0), PHASE_2_MS);
    };
    card.addEventListener("mouseenter", enter);
    card.addEventListener("mouseleave", leave);
    return () => {
      card.removeEventListener("mouseenter", enter);
      card.removeEventListener("mouseleave", leave);
      clearTimeout(timer);
    };
  }, [state]);

  // Controlled + sequenced: mirror the mouse handler's 0→1→2 (or 2→1→0)
  // progression when `state` transitions. Opt-in so /system static previews
  // still jump straight to the target phase.
  const prevStateRef = useRef(state);
  useEffect(() => {
    if (!playSequence || state === undefined) return;
    const prev = prevStateRef.current;
    prevStateRef.current = state;
    // Skip the initial mount and no-op re-renders — only real transitions play.
    if (prev === state) return;
    let timer: ReturnType<typeof setTimeout>;
    if (state === "hover") {
      setInternalPhase(1);
      timer = setTimeout(() => setInternalPhase(2), PHASE_1_MS);
    } else {
      setInternalPhase(1);
      timer = setTimeout(() => setInternalPhase(0), PHASE_2_MS);
    }
    return () => clearTimeout(timer);
  }, [state, playSequence]);

  const phase: Phase = playSequence
    ? internalPhase
    : state === "hover"
    ? 2
    : state === "rest"
    ? 0
    : internalPhase;

  return (
    <div
      ref={anchorRef}
      className="absolute inset-0"
      style={{
        // Figma-style alpha mask — the workspace fades softly into the card
        // edges (25% inset each side) instead of getting sharp-cut by the
        // card's overflow-clip. Only affects the edge-hugging TopButtons and
        // BottomBar; the Widget + Cursor sit inside the opaque middle band.
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0, black 25%, black 75%, transparent 100%)",
        maskImage:
          "linear-gradient(to right, transparent 0, black 25%, black 75%, transparent 100%)",
      }}
    >
      <TopButtons phase={phase} />
      <Widget phase={phase} />
      <Cursor phase={phase} />
      <BottomBar phase={phase} />
    </div>
  );
}

// ── Top row ────────────────────────────────────────────────────────────────
function TopButtons({ phase }: { phase: Phase }) {
  const gone = phase >= 1;
  const baseSquare: React.CSSProperties = {
    position: "absolute",
    top: 0,
    width: 39,
    height: 39,
    background: "white",
    borderRadius: 6,
    boxShadow: ROW_ITEM_SHADOW,
  };

  return (
    <div
      style={{
        position: "absolute",
        top: 139,
        left: -14.5,
        width: 229,
        height: 40,
        transform: gone ? "translateX(-220px)" : "translateX(0)",
        opacity: gone ? 0 : 1,
        transition: `transform ${PHASE_1_MS}ms ${EASE_OUT}, opacity ${PHASE_1_MS}ms ${EASE_OUT}`,
        willChange: "transform, opacity",
      }}
    >
      {/* Blank square — leftmost, mostly clipped by card */}
      <div style={{ ...baseSquare, left: 0 }} />

      {/* Aa specimen — gradient text on white square */}
      <div style={{ ...baseSquare, left: 47, width: 40, height: 40 }}>
        <p
          style={{
            position: "absolute",
            left: 4,
            top: 5,
            fontFamily: "Inter, system-ui, sans-serif",
            fontWeight: 700,
            fontSize: 24,
            letterSpacing: "-1.2px",
            lineHeight: "normal",
            margin: 0,
            backgroundImage:
              "linear-gradient(235.85deg, #e5f4ff 5%, #4298f3 67%, #9bcbff 95%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            whiteSpace: "nowrap",
          }}
        >
          Aa
        </p>
      </div>

      {/* "Button" — white square with a bright blue pill inside */}
      <div style={{ ...baseSquare, left: 95, overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            background: "#0d99ff",
            color: "white",
            padding: "2.2px 4.4px",
            borderRadius: 1.8,
            fontFamily: "Inter, system-ui, sans-serif",
            fontSize: 6.1,
            fontWeight: 500,
            lineHeight: "8.8px",
            letterSpacing: "0.03px",
            whiteSpace: "nowrap",
          }}
        >
          Button
        </div>
      </div>

      {/* Mesh thumbnail — Figma 38x38 gradient tile (node 517:765) */}
      <div
        style={{
          ...baseSquare,
          left: 142,
          width: 40,
          height: 40,
          padding: 1,
          overflow: "hidden",
        }}
      >
        <svg
          width="38"
          height="38"
          viewBox="0 0 38 38"
          fill="none"
          aria-hidden
          style={{ display: "block" }}
        >
          <g clipPath="url(#dp-mesh-clip)">
            <rect width="38" height="38" rx="5" fill="url(#dp-mesh-base)" />
            <g filter="url(#dp-mesh-blur)">
              <path
                d="M22.8809 23.6739C18.2714 18.5869 -0.087307 18.25 -5.5 17L-2 39H42V9C37.5476 16.0109 27.4905 28.7609 22.8809 23.6739Z"
                fill="url(#dp-mesh-blob)"
              />
            </g>
          </g>
          <defs>
            <filter
              id="dp-mesh-blur"
              x="-17.7"
              y="-3.2"
              width="71.9"
              height="54.4"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="BackgroundImageFix"
                result="shape"
              />
              <feGaussianBlur stdDeviation="6.1" result="effect1_foregroundBlur" />
            </filter>
            <linearGradient
              id="dp-mesh-base"
              x1="19"
              y1="0"
              x2="19"
              y2="38"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="white" />
              <stop offset="1" stopColor="#9BCBFF" />
            </linearGradient>
            <linearGradient
              id="dp-mesh-blob"
              x1="39.9048"
              y1="16.1739"
              x2="14.5688"
              y2="39.6886"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="white" stopOpacity="0" />
              <stop offset="0.370192" stopColor="#009DFF" />
              <stop offset="1" stopColor="#1833BB" />
            </linearGradient>
            <clipPath id="dp-mesh-clip">
              <rect width="38" height="38" rx="5" fill="white" />
            </clipPath>
          </defs>
        </svg>
      </div>

      {/* Blank square — rightmost, mostly clipped by card */}
      <div style={{ ...baseSquare, left: 190 }} />
    </div>
  );
}

// ── Cursor ─────────────────────────────────────────────────────────────────
// Phase 0: rests inside the toolbar area (bottom-left).
// Phase 1: travels to the widget's future top-left — the drag origin.
// Phase 2: pulls to the bottom-right corner as the widget grows behind it.
// Cursor SVG tip sits at (left + 16, top + 16), so the wrapper offsets are
// tip-anchor − 16 in both axes.
const CURSOR_POSITIONS: Record<Phase, { left: number; top: number }> = {
  0: { left: 52, top: 156 },
  1: { left: 40, top: 84 },   // tip at widget top-left (56, 100)
  2: { left: 126, top: 184 }, // tip at widget bottom-right (142, 200)
};

function Cursor({ phase }: { phase: Phase }) {
  const pos = CURSOR_POSITIONS[phase];
  // Match the timing of the concurrent event: rows in phase 1, widget in phase 2.
  const duration = phase === 2 ? PHASE_2_MS : PHASE_1_MS;
  return (
    <div
      style={{
        position: "absolute",
        left: pos.left,
        top: pos.top,
        width: 32,
        height: 32,
        transition: `left ${duration}ms ${EASE_OUT}, top ${duration}ms ${EASE_OUT}`,
        pointerEvents: "none",
      }}
    >
      <svg
        width="12"
        height="14"
        viewBox="0 0 12 14"
        style={{
          position: "absolute",
          left: 16,
          top: 16,
          filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.35))",
          overflow: "visible",
        }}
        aria-hidden
      >
        <path
          d="M0 0 L11 5 L5 6.5 L4 13 Z"
          fill="#18A0FB"
          stroke="#FFF"
          strokeWidth="1"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

// ── Widget (hover-only) ────────────────────────────────────────────────────
// Final size 88×100, top-left anchored at (56, 34) so it lands horizontally
// centered in the 200-wide card. Rest: 0×0 (invisible). Hover: grows out
// from the top-left corner, like drag-drawing a Figma frame — the inner
// content is revealed by the widening overflow: hidden clip.
const WIDGET_LEFT = 56;
const WIDGET_TOP = 100;
const WIDGET_W = 88;
const WIDGET_H = 100;
function Widget({ phase }: { phase: Phase }) {
  const grown = phase === 2;
  return (
    <div
      style={{
        position: "absolute",
        top: WIDGET_TOP,
        left: WIDGET_LEFT,
        width: grown ? WIDGET_W : 0,
        height: grown ? WIDGET_H : 0,
        transition: `width ${PHASE_2_MS}ms ${EASE_OUT}, height ${PHASE_2_MS}ms ${EASE_OUT}`,
        pointerEvents: "none",
        willChange: "width, height",
      }}
    >
      {/* Frame body — grows with the container. overflow: hidden clips the
          fixed-size content underneath so it reveals as the frame widens.
          Hidden entirely at rest so the 1px border doesn't render as a
          visible dot when width/height are 0. Visibility hide is delayed
          on leave so the shrink animation stays visible. */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "white",
          border: "1px solid #18A0FB",
          overflow: "hidden",
          visibility: grown ? "visible" : "hidden",
          transition: `visibility 0ms linear ${grown ? "0ms" : `${PHASE_2_MS}ms`}`,
          // Diagonal drop-shadow from Figma — light source bottom-left.
          filter:
            "drop-shadow(29px -28px 5.5px rgba(0,66,153,0)) drop-shadow(19px -18px 5px rgba(0,66,153,0.01)) drop-shadow(11px -10px 4.5px rgba(0,66,153,0.03)) drop-shadow(5px -4px 3px rgba(0,66,153,0.04)) drop-shadow(1px -1px 2px rgba(0,66,153,0.05))",
        }}
      >
        {/* Content laid out at final 88×100 so it stays put while the frame
            grows around it — the parent's overflow: hidden does the reveal. */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: WIDGET_W,
            height: WIDGET_H,
            padding: 8,
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Image placeholder — light-blue rect with the classic "X" diagonals */}
          <div
            style={{
              width: 72,
              height: 47,
              background: "#d6eeff",
              borderRadius: 2,
              position: "relative",
              overflow: "hidden",
            }}
          >
            <svg
              width="72"
              height="47"
              viewBox="0 0 72 47"
              preserveAspectRatio="none"
              aria-hidden
              style={{ position: "absolute", inset: 0, display: "block" }}
            >
              <path d="M0 0 L72 47" stroke="#ADDCFF" />
              <path d="M0 47 L72 0" stroke="#ADDCFF" />
            </svg>
          </div>

          {/* Text lines — widths 57 / full(72) / 65 / full(72) */}
          <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
            <div style={{ height: 2, width: 57, background: "#eaf6ff" }} />
            <div style={{ height: 2, width: 72, background: "#eaf6ff" }} />
            <div style={{ height: 2, width: 65, background: "#eaf6ff" }} />
            <div style={{ height: 2, width: 72, background: "#eaf6ff" }} />
          </div>
        </div>
      </div>

      {/* Corner selection handles — 8×8 squares tracking each corner of the
          growing frame. At 0×0 they collapse into a single point and separate
          as the frame expands, matching Figma's live drag-out preview. */}
      {[
        { top: -4, left: -4 },
        { top: -4, right: -4 },
        { bottom: -4, left: -4 },
        { bottom: -4, right: -4 },
      ].map((corner, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: 8,
            height: 8,
            background: "white",
            border: "1px solid #18A0FB",
            // Handles appear as soon as the frame has any size to hug (phase 2).
            opacity: phase === 2 ? 1 : 0,
            transition: `opacity 160ms ease ${phase === 2 ? "60ms" : "0ms"}`,
            ...corner,
          }}
        />
      ))}
    </div>
  );
}

// ── Bottom row ─────────────────────────────────────────────────────────────
const TOOLS: { icon: string; dropdown?: boolean; active?: boolean }[] = [
  { icon: "tool-01.svg", dropdown: true, active: true },
  { icon: "tool-02.svg", dropdown: true },
  { icon: "tool-03.svg", dropdown: true },
  { icon: "tool-04.svg", dropdown: true },
  { icon: "tool-05.svg" },
  { icon: "tool-06.svg" },
  { icon: "tool-07.svg" },
];

function BottomBar({ phase }: { phase: Phase }) {
  const gone = phase >= 1;
  return (
    <div
      style={{
        position: "absolute",
        top: 190,
        left: -41,
        height: 20,
        width: 249.4,
        transform: gone ? "translateX(220px)" : "translateX(0)",
        opacity: gone ? 0 : 1,
        transition: `transform ${PHASE_1_MS}ms ${EASE_OUT}, opacity ${PHASE_1_MS}ms ${EASE_OUT}`,
        willChange: "transform, opacity",
      }}
    >
      {/* Design toolbar */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 146,
          height: 20,
          background: "white",
          borderRadius: 3,
          boxShadow: ROW_ITEM_SHADOW,
          display: "flex",
          alignItems: "stretch",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: 3.333,
            padding: 3.333,
            alignItems: "center",
          }}
        >
          {TOOLS.map((t, i) => (
            <ToolButton
              key={t.icon}
              icon={t.icon}
              active={t.active}
              dropdown={t.dropdown}
              chevronIcon={t.dropdown ? `chevron-0${Math.min(i + 1, 4)}.svg` : undefined}
            />
          ))}
        </div>

        {/* Dev-mode toggle */}
        <div
          style={{
            marginLeft: "auto",
            borderLeft: "0.417px solid #e6e6e6",
            width: 26.667,
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 16.667,
              height: 10,
              background: "#f5f5f5",
              borderRadius: 2.083,
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 0.417,
                top: 0.417,
                width: 9.167,
                height: 9.167,
                background: "white",
                borderRadius: 1.667,
                boxShadow:
                  "0 0 0.208px rgba(0,0,0,0.3), 0 0.417px 1.25px rgba(0,0,0,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/design-toolbar/dev-mode.svg"
                alt=""
                aria-hidden
                loading="eager"
                fetchPriority="high"
                decoding="async"
                style={{ width: 10, height: 10, display: "block" }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Color chits */}
      <div
        style={{
          position: "absolute",
          left: 153,
          top: 0,
          height: 20,
          background: "white",
          borderRadius: 3,
          paddingRight: 3.4,
          display: "flex",
          alignItems: "center",
          boxShadow: ROW_ITEM_SHADOW,
        }}
      >
        {["#007AFF", "#58a8ff", "#9bcbff", "#c5e1ff", "#dbecff"].map((c) => (
          <div
            key={c}
            style={{
              padding: 3.4,
              width: 18.6,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 13.24,
                height: 13.24,
                borderRadius: 1.9,
                background: c,
                border: "0.94px solid rgba(0,0,0,0.1)",
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function ToolButton({
  icon,
  active,
  dropdown,
  chevronIcon,
}: {
  icon: string;
  active?: boolean;
  dropdown?: boolean;
  chevronIcon?: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 0.417,
        background: active ? "#0d99ff" : "transparent",
        borderRadius: 2.083,
      }}
    >
      <div
        style={{
          width: 10,
          height: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 2.083,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/design-toolbar/${icon}`}
          alt=""
          aria-hidden
          loading="eager"
          fetchPriority="high"
          decoding="async"
          style={{
            width: 10,
            height: 10,
            display: "block",
            filter: active ? "brightness(0) invert(1)" : undefined,
          }}
        />
      </div>
      {dropdown && chevronIcon ? (
        <div
          style={{
            width: 6.667,
            padding: "1.667px 0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/design-toolbar/${chevronIcon}`}
            alt=""
            aria-hidden
            loading="eager"
            fetchPriority="high"
            decoding="async"
            style={{
              width: 10,
              height: 10,
              display: "block",
              filter: active ? "brightness(0) invert(1)" : undefined,
            }}
          />
        </div>
      ) : null}
    </div>
  );
}
