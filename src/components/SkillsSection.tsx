"use client";

import SectionLabel from "./SectionLabel";
import { useReveal } from "./useReveal";

type Tool = {
  slug: string;
  label: string;
  src: string;
  /** Optional tile background — Claude tint or plain white on rounded tile per Figma 309:424/434/432. */
  tile?: "claude" | "white";
};

const tools: Tool[] = [
  { slug: "figma",  label: "Figma",         src: "/tools/figma.svg" },
  { slug: "ai",     label: "Illustrator",   src: "/tools/ai.svg" },
  { slug: "ps",     label: "Photoshop",     src: "/tools/ps.svg" },
  { slug: "ae",     label: "After Effects", src: "/tools/ae.svg" },
  { slug: "pr",     label: "Premiere Pro",  src: "/tools/pr.svg" },
  { slug: "claude", label: "Claude",        src: "/tools/claude.svg",      tile: "claude" },
  { slug: "codex",  label: "Codex",         src: "/tools/logo-codex.png",  tile: "white" },
  { slug: "cursor", label: "Cursor",        src: "/tools/logo-cursor.png", tile: "white" },
];

export default function SkillsSection() {
  const scope = useReveal<HTMLElement>();
  return (
    <section
      ref={scope}
      aria-labelledby="skills-title"
      className="w-full"
    >
      <div className="flex flex-col items-start gap-6 overflow-clip px-2.5 pt-20 pb-8 sm:gap-8 sm:pt-32">
        <div data-reveal>
          <SectionLabel tone="green">03 技能与工具</SectionLabel>
        </div>

        <h2
          id="skills-title"
          data-reveal
          className="whitespace-nowrap text-[20px] font-black leading-tight text-[color:var(--fx-fg)]"
        >
          图像、
          <a
            href="https://www.bilibili.com/video/BV15ZADz4EbD"
            target="_blank"
            rel="noopener noreferrer"
            data-tooltip="查看MG动画作品"
            className="skills-video-link relative text-[color:var(--fx-fg-muted)] underline decoration-[color:var(--fx-fg-muted)]/40 decoration-1 underline-offset-[4px] transition-colors duration-200 hover:text-[color:var(--fx-fg)] hover:decoration-[color:var(--fx-fg)]"
          >
            视频
          </a>
          多维能力
        </h2>
      </div>

      {/* Keyframes live inline so Turbopack CSS delivery can't miss them. */}
      <style>{`
        @keyframes skills-marquee-x {
          0%   { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .skills-marquee-track {
          animation: skills-marquee-x 24s linear infinite;
          will-change: transform;
        }
        @media (prefers-reduced-motion: reduce) {
          .skills-marquee-track { animation: none; }
        }
      `}</style>

      <div
        data-reveal
        className="skills-marquee-viewport relative overflow-hidden py-8"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          maskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        {/* Two identical tracks laid flush; -50% lands exactly on the second copy. */}
        <div className="skills-marquee-track flex w-max">
          <ToolRow tools={tools} />
          <ToolRow tools={tools} ariaHidden />
        </div>
      </div>
    </section>
  );
}

function ToolRow({ tools, ariaHidden = false }: { tools: Tool[]; ariaHidden?: boolean }) {
  return (
    <ul
      className="flex shrink-0 items-center gap-4 pr-4"
      aria-hidden={ariaHidden || undefined}
    >
      {tools.map((t) => (
        <li key={t.slug} className="shrink-0">
          <ToolTile tool={t} />
        </li>
      ))}
    </ul>
  );
}

function ToolTile({ tool }: { tool: Tool }) {
  const tileClass =
    tool.tile === "claude"
      ? "bg-[#f0eee5] rounded-[12px]"
      : tool.tile === "white"
      ? "bg-white rounded-[12px]"
      : "";
  return (
    <div
      title={tool.label}
      className={`relative grid h-16 w-16 place-items-center overflow-hidden ${tileClass}`}
    >
      {/* Figma's SVG is 43×64 (tall & narrow) — let it size intrinsically so
          it isn't squeezed by object-contain. Everything else fills the tile. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={tool.src}
        alt={tool.label}
        width={64}
        height={64}
        loading="eager"
        decoding="async"
        draggable={false}
        className={
          tool.slug === "figma"
            ? "h-full w-auto object-contain"
            : "h-full w-full object-contain"
        }
      />
    </div>
  );
}
