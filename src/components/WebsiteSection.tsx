"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperClass } from "swiper";
import { Keyboard } from "swiper/modules";
import "swiper/css";
import SectionLabel from "./SectionLabel";
import { useReveal } from "./useReveal";

const projects = [
  { slug: "sopu",       title: "Solara Processing Unit", thumbnail: "/thumbnails/01_thumbnail_Sopu.webp",       url: "https://ycai5160.github.io/Sopu_backup/" },
  { slug: "rankchain",  title: "RankChain",              thumbnail: "/thumbnails/02_thumbnail_rankchain.webp",  url: "https://rankchain.netlify.app/" },
  { slug: "infolaunch", title: "Info.Launch",            thumbnail: "/thumbnails/03_thumbnail_infolaunch.webp", url: "https://infolaunch.netlify.app/" },
  { slug: "privai",     title: "PrivAI",                 thumbnail: "/thumbnails/04_thumbnail_privai.webp",     url: "https://privaiagent.netlify.app/" },
  { slug: "lolforge",   title: "lol.Forge",              thumbnail: "/thumbnails/05_thumbnail_lolforge.webp",   url: "https://lolforge.netlify.app/" },
  { slug: "pulse",      title: "Pulse",                  thumbnail: "/thumbnails/06_thumbnail_pulse.webp",      url: "https://designer789.github.io/Pulse/" },
  { slug: "credhub",    title: "Cred.Hub",               thumbnail: "/thumbnails/07_thumbnail_credhub.webp",    url: "https://credhubprotocol.netlify.app/" },
  { slug: "sonicai",    title: "Sonic AI",               thumbnail: "/thumbnails/08_thumbnail_sonicai.webp",    url: "https://designer789.github.io/Sonic-AI/" },
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function WebsiteSection() {
  const swiperRef = useRef<SwiperClass | null>(null);
  const [active, setActive] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const total = projects.length;

  const syncBounds = (s: SwiperClass) => {
    setActive(s.activeIndex);
    setAtStart(s.isBeginning);
    setAtEnd(s.isEnd);
  };

  const scope = useReveal<HTMLElement>();

  return (
    <section
      ref={scope}
      aria-labelledby="project-website-title"
      className="w-full"
    >
      <div className="flex flex-col items-start gap-6 overflow-clip px-2.5 pt-20 pb-8 sm:gap-8 sm:pt-32">
        <div data-reveal>
          <SectionLabel tone="purple">02 网页设计</SectionLabel>
        </div>

        <div data-reveal className="flex w-full flex-col gap-4">
          <div className="flex w-full flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h2
              id="project-website-title"
              className="text-[16px] font-black leading-tight tracking-[-0.03em] text-[color:var(--fx-fg)] sm:text-[18px]"
            >
              AdTactics Marketing International Limited, HongKong
            </h2>
            <span className="shrink-0 text-[11px] font-medium leading-5 text-[color:var(--fx-fg-muted)]">
              2023 — 2025
            </span>
          </div>

          <p className="text-[14px] font-medium leading-6 text-[color:var(--fx-fg-muted)]">
          面向Web3创新项目的营销代理公司，客户覆盖工具、NFT、基础设施等项目类型。作为网页设计师，针对不同项目目标，设计Logo、Banner、网页并部署发布。
          </p>
        </div>
      </div>

      {/* Carousel — 2 in view */}
      <div data-reveal className="relative select-none">
        <Swiper
          modules={[Keyboard]}
          slidesPerView="auto"
          spaceBetween={12}
          speed={520}
          keyboard={{ enabled: true }}
          grabCursor
          allowTouchMove
          onSwiper={(s) => {
            swiperRef.current = s;
            syncBounds(s);
          }}
          onSlideChange={syncBounds}
          onBreakpoint={syncBounds}
          className="[&_.swiper-wrapper]:cursor-grab [&_.swiper-wrapper]:active:cursor-grabbing"
        >
          {projects.map((p, i) => (
            // Slide widths are CSS-driven (auto mode) so they're correct at
            // first paint — prevents the "only 1 slide visible" flash on
            // desktop while Swiper's breakpoints JS hasn't applied yet.
            <SwiperSlide key={p.slug} className="!w-[77%] sm:!w-[calc(50%-6px)]">
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={p.title}
                className="group block"
              >
                <div className="rounded-[6px] border border-[color:var(--fx-border-card)] bg-white p-[4px] shadow-[0_0_2px_0_rgba(0,0,0,0.1)]">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[4px] border border-[#ececec]">
                    <Image
                      src={p.thumbnail}
                      alt={p.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 400px"
                      loading="eager"
                      fetchPriority={i === 0 ? "high" : undefined}
                      quality={95}
                      draggable={false}
                      className="object-cover"
                    />
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100">
                      <span className="inline-flex scale-70 items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-medium leading-4 text-[color:var(--fx-fg)] shadow-[0_1px_2px_0_rgba(0,0,0,0.08)] transition-transform duration-[280ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-100">
                        visit
                        <svg
                          viewBox="0 0 12 12"
                          width="10"
                          height="10"
                          aria-hidden="true"
                        >
                          <path
                            d="M3 9 9 3M4 3h5v5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.25"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>
                <div className="mt-3 px-0.5">
                  <span className="block truncate text-[12px] font-medium leading-4 text-[color:var(--fx-fg)]">
                    {p.title}
                  </span>
                </div>
              </a>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Page counter nav — ← 01 / 08 → */}
      <div data-reveal className="flex items-center justify-center gap-4 py-6">
        <ArrowButton
          direction="prev"
          disabled={atStart}
          onClick={() => swiperRef.current?.slidePrev()}
        />
        <div
          aria-live="polite"
          className="tabular-nums text-[11px] font-medium leading-4 text-[color:var(--fx-fg-muted)]"
        >
          <span className="text-[color:var(--fx-fg)]">{pad(active + 1)}</span>
          <span className="mx-1.5 text-[color:var(--fx-fg-muted)]/60">/</span>
          <span>{pad(total)}</span>
        </div>
        <ArrowButton
          direction="next"
          disabled={atEnd}
          onClick={() => swiperRef.current?.slideNext()}
        />
      </div>
    </section>
  );
}

function ArrowButton({
  direction,
  disabled,
  onClick,
}: {
  direction: "prev" | "next";
  disabled?: boolean;
  onClick: () => void;
}) {
  const label = direction === "prev" ? "上一张" : "下一张";
  const path = direction === "prev" ? "M15 6 9 12l6 6" : "M9 6 15 12l-6 6";
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className="group grid h-7 w-7 place-items-center rounded-md text-[color:var(--fx-fg)] transition-colors hover:bg-[color:var(--fx-surface-card)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--fx-fg)]/25 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:cursor-not-allowed disabled:text-[color:var(--fx-fg-muted)]/40 disabled:hover:bg-transparent"
    >
      <svg
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={`transition-transform duration-300 ease-out ${
          direction === "prev"
            ? "group-hover:-translate-x-[1.5px] group-disabled:!translate-x-0"
            : "group-hover:translate-x-[1.5px] group-disabled:!translate-x-0"
        }`}
      >
        <path d={path} />
      </svg>
    </button>
  );
}
