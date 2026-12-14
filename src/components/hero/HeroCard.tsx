"use client";

/**
 * Tinted glass card used in the homepage hero. Three tones (purple / blue /
 * green) with matching soft blob backgrounds and a centered PingFang heading.
 * Extracted so both `Hero` and the /system component page can render it.
 */
export type HeroCardTone = "purple" | "blue" | "green";

export default function HeroCard({
  tone,
  title,
  children,
}: {
  tone: HeroCardTone;
  title: string;
  children?: React.ReactNode;
}) {
  const surface =
    tone === "purple"
      ? "bg-gradient-to-b from-[#faf6ff] to-[#ecdeff]"
      : tone === "blue"
      ? "bg-[#e5f4ff]"
      : "bg-gradient-to-b from-[#e7f7ef] to-[#b8f2be]";

  const titleColor =
    tone === "purple"
      ? "text-[#6f26cc]"
      : tone === "blue"
      ? "text-[#0075cc]"
      : "text-[#14ae5c]";

  return (
    <div
      data-core-card
      style={{ opacity: 1 }}
      className={`relative h-[240px] w-full overflow-clip rounded-md ${surface}`}
    >
      {/* Blob layer — two ellipses positioned 1:1 to Figma (node 428:178). */}
      {tone === "purple" && (
        <>
          {/* bg-r — deeper purple ellipse, blur 75 */}
          <svg
            aria-hidden
            className="pointer-events-none absolute"
            style={{ left: 47, top: 116, overflow: "visible" }}
            width={207}
            height={200}
            viewBox="0 0 207 200"
          >
            <defs>
              <filter
                id="hero-blob-purple-r"
                x="-150%"
                y="-150%"
                width="400%"
                height="400%"
              >
                <feGaussianBlur stdDeviation="75" />
              </filter>
            </defs>
            <ellipse
              cx="103.5"
              cy="100"
              rx="103.5"
              ry="100"
              fill="#8E71FF"
              filter="url(#hero-blob-purple-r)"
            />
          </svg>

          {/* bg-l — soft purple ellipse, blur 60 */}
          <svg
            aria-hidden
            className="pointer-events-none absolute"
            style={{ left: -41, top: 148, overflow: "visible" }}
            width={109}
            height={116}
            viewBox="0 0 109 116"
          >
            <defs>
              <filter
                id="hero-blob-purple-l"
                x="-150%"
                y="-150%"
                width="400%"
                height="400%"
              >
                <feGaussianBlur stdDeviation="60" />
              </filter>
            </defs>
            <ellipse
              cx="54.5"
              cy="58"
              rx="54.5"
              ry="58"
              fill="#B377FF"
              filter="url(#hero-blob-purple-l)"
            />
          </svg>
        </>
      )}
      {tone === "blue" && (
        <>
          {/* bg-r — soft sky-blue ellipse, blur 75 (Figma 485:2689) */}
          <svg
            aria-hidden
            className="pointer-events-none absolute"
            style={{ left: 69.21, top: 130.24, overflow: "visible" }}
            width={207}
            height={204.38}
            viewBox="0 0 207 204.38"
          >
            <defs>
              <filter
                id="hero-blob-blue-r"
                x="-150%"
                y="-150%"
                width="400%"
                height="400%"
              >
                <feGaussianBlur stdDeviation="75" />
              </filter>
            </defs>
            <ellipse
              cx="103.5"
              cy="102.19"
              rx="103.5"
              ry="102.19"
              fill="#7FD0FF"
              filter="url(#hero-blob-blue-r)"
            />
          </svg>

          {/* bg-l — deeper cyan ellipse, blur 60 (Figma 485:2690) */}
          <svg
            aria-hidden
            className="pointer-events-none absolute"
            style={{ left: -58, top: 145, overflow: "visible" }}
            width={109}
            height={116}
            viewBox="0 0 109 116"
          >
            <defs>
              <filter
                id="hero-blob-blue-l"
                x="-150%"
                y="-150%"
                width="400%"
                height="400%"
              >
                <feGaussianBlur stdDeviation="60" />
              </filter>
            </defs>
            <ellipse
              cx="54.5"
              cy="58"
              rx="54.5"
              ry="58"
              fill="#1ABCFE"
              filter="url(#hero-blob-blue-l)"
            />
          </svg>
        </>
      )}
      {tone === "green" && (
        <>
          {/* bg-r — deep green ellipse, rotated -67.81° so the long axis
              rakes down-left across the card. Figma 572:1093 wraps a
              267.42×268.856 flex-centred box at (-91, 123) around a 207×204
              ellipse; the wrapper's centre lands at (42.71, 257.43), so we
              anchor the inline SVG there and rotate around that point.
              Fill: #43BE7D, blur 75 (Figma bg-r inset ≈ -73%). */}
          <svg
            aria-hidden
            className="pointer-events-none absolute"
            style={{
              left: -60.79,
              top: 155.24,
              overflow: "visible",
              transform: "rotate(-67.81deg)",
              transformOrigin: "103.5px 102.19px",
            }}
            width={207}
            height={204.38}
            viewBox="0 0 207 204.38"
          >
            <defs>
              <filter
                id="hero-blob-green-r"
                x="-150%"
                y="-150%"
                width="400%"
                height="400%"
              >
                <feGaussianBlur stdDeviation="75" />
              </filter>
            </defs>
            <ellipse
              cx="103.5"
              cy="102.19"
              rx="103.5"
              ry="102.19"
              fill="#43BE7D"
              filter="url(#hero-blob-green-r)"
            />
          </svg>

          {/* bg-l — softer green ellipse, no rotation. Figma 572:1092 places
              a 140×133 box at (98, 181); the ellipse (70×66.5 radii) fills
              it. Fill: #5AC68B, blur 60 (Figma bg-l inset ≈ -90%). */}
          <svg
            aria-hidden
            className="pointer-events-none absolute"
            style={{ left: 98, top: 181, overflow: "visible" }}
            width={140}
            height={133}
            viewBox="0 0 140 133"
          >
            <defs>
              <filter
                id="hero-blob-green-l"
                x="-150%"
                y="-150%"
                width="400%"
                height="400%"
              >
                <feGaussianBlur stdDeviation="60" />
              </filter>
            </defs>
            <ellipse
              cx="70"
              cy="66.5"
              rx="70"
              ry="66.5"
              fill="#5AC68B"
              filter="url(#hero-blob-green-l)"
            />
          </svg>
        </>
      )}

      {/* Heading */}
      <div className="relative flex items-center justify-center px-4 py-5">
        <p
          className={`whitespace-nowrap text-[12px] font-medium leading-5 tracking-[0.48px] ${titleColor}`}
        >
          {title}
        </p>
      </div>

      {/* Visual slot — children are absolutely positioned over the card (below the heading). */}
      {children ? (
        <div className="pointer-events-none absolute inset-0">{children}</div>
      ) : null}

      {/* Overlay-blend border — sits above content so the ring picks up the blob tints. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] border-2 border-[rgba(225,225,225,0.4)]"
        style={{ mixBlendMode: "overlay" }}
      />

      {/* Inner highlight — 1px inset white rim, per Figma. */}
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_1px_1px_0px_0px_rgba(255,255,255,0.25)]" />
    </div>
  );
}
