"use client";

import Image from "next/image";
import Link from "next/link";
import SectionLabel from "./SectionLabel";
import { useReveal } from "./useReveal";

/**
 * Homepage — Project 01 · Subflow (Figma nodes 290:53 + 293:76).
 *
 * Intro block + dashboard preview card. Wrapped in a <Link> so the whole
 * section acts as an entry point into the case study at /work/subflow.
 */
export default function ProjectSubflow() {
  const scope = useReveal<HTMLElement>();
  return (
    <section
      ref={scope}
      aria-labelledby="project-subflow-title"
      className="w-full"
    >
      <div className="flex flex-col items-start gap-6 overflow-clip px-2.5 pt-20 pb-8 sm:gap-8 sm:pt-32">
        <div data-reveal>
          <SectionLabel tone="blue">01 产品设计</SectionLabel>
        </div>

        <div data-reveal className="flex w-full flex-col gap-4">
          <div className="flex w-full flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h2
              id="project-subflow-title"
              className="text-[20px] font-black leading-tight text-[color:var(--fx-fg)]"
            >
              Subflow／AI 字幕编辑工具
            </h2>
            <span className="shrink-0 whitespace-pre text-[11px] font-medium leading-5 text-[color:var(--fx-fg-muted)]">
              {"个人项目  2026"}
            </span>
          </div>

          <p className="text-[14px] font-medium leading-6 text-[color:var(--fx-fg-muted)]">
            覆盖音视频 AI 转录、校对与样式编辑的一体化字幕工具，帮助视频创作者高效生成字幕。项目产出包括用户研究、洞察提取、问题定义及交互方案设计。使用Claude Code将核心流程转化为高保真可交互原型。
          </p>
        </div>
      </div>

      <Link
        href="/work/subflow"
        aria-label="打开 Subflow 案例研究"
        data-reveal
        className="group relative block overflow-clip rounded-[8px] bg-[#f6f6f6] px-4 py-14 sm:px-[32px] sm:py-[128px]"
      >
        <div className="flex items-center justify-center gap-2.5">
          <div className="relative aspect-[1440/1024] flex-1 min-w-0 overflow-hidden rounded-[4px] shadow-[0_0_30px_-5px_rgba(12,12,13,0.1)]">
            <Image
              src="/subflow/subflow-preview-1.webp"
              alt="Subflow — 项目列表"
              fill
              sizes="(max-width: 700px) 50vw, 320px"
              quality={95}
              priority
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[1440/1024] flex-1 min-w-0 overflow-hidden rounded-[4px] shadow-[0_0_30px_-5px_rgba(12,12,13,0.1)]">
            <Image
              src="/subflow/subflow-preview-2.webp"
              alt="Subflow — 字幕转录编辑器"
              fill
              sizes="(max-width: 700px) 50vw, 320px"
              quality={95}
              loading="eager"
              fetchPriority="high"
              className="object-cover"
            />
          </div>
        </div>
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/10 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100">
          <span className="inline-flex scale-70 items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-medium leading-4 text-[color:var(--fx-fg)] shadow-[0_1px_2px_0_rgba(0,0,0,0.08)] transition-transform duration-[280ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-100">
            view case study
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
      </Link>
    </section>
  );
}
