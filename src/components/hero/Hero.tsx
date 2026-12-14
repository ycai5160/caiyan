"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCards } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-cards";

import AiWorkflow from "./AiWorkflow";
import DesignPreview from "./DesignPreview";
import HeroCard, { type HeroCardTone } from "./HeroCard";
import PaperStack from "./PaperStack";
import { useReveal } from "../useReveal";

type VisualProps = { state?: "rest" | "hover"; playSequence?: boolean };
type VisualComponent = (props: VisualProps) => React.ReactElement;

type Card = {
  tone: HeroCardTone;
  title: string;
  Visual: VisualComponent;
};

const cards: Card[] = [
  { tone: "purple", title: "需求分析与问题定义", Visual: PaperStack },
  { tone: "blue", title: "交互设计与规范", Visual: DesignPreview },
  { tone: "green", title: "AI 工作流", Visual: AiWorkflow },
];

// Only ONE branch mounts at a time — each visual contains SVG defs with static
// ids (dp-mesh-clip, paper01-cover, aiw-frame-blur-a, hero-blob-*). Mounting
// both branches (and toggling with `display:none`) creates duplicate ids and
// makes `url(#...)` refs on the visible instance resolve to defs inside the
// hidden subtree, so filters/clips silently fail.
function useMinWidth(px: number) {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(`(min-width: ${px}px)`);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(`(min-width: ${px}px)`).matches,
    // SSR default: assume desktop. Static export has no viewport info at build
    // time; defaulting to the mobile EffectCards stack means desktop users see
    // only card 1 (top of stack) until hydration swaps in the grid. Desktop is
    // the portfolio's primary audience, so we optimise for that path; mobile
    // users briefly see a cramped 3-col layout before hydration flips to the
    // swiper.
    () => true
  );
}

export default function Hero() {
  const isDesktop = useMinWidth(640);
  const [active, setActive] = useState(0);
  const [playedOnMount, setPlayedOnMount] = useState(false);
  const scope = useReveal<HTMLElement>({
    immediate: true,
    delay: 0.05,
    deps: [isDesktop],
  });

  useEffect(() => {
    if (isDesktop) return;
    const id = requestAnimationFrame(() => setPlayedOnMount(true));
    return () => cancelAnimationFrame(id);
  }, [isDesktop]);

  return (
    <section ref={scope} aria-labelledby="hero-title" className="w-full">
      <div className="flex flex-col items-center gap-5 overflow-clip px-2.5 pt-20 pb-8 text-center sm:gap-6 sm:pt-32">
        <h1
          id="hero-title"
          data-reveal
          className="whitespace-nowrap font-[family-name:var(--font-jakarta)] font-semibold leading-none tracking-[-0.03em] text-[color:var(--fx-fg)] text-[clamp(24px,8vw,40px)]"
        >
          From Design to live.
        </h1>
        <p
          data-reveal
          className="text-[clamp(16px,4.5vw,20px)] font-black leading-tight text-[color:var(--fx-fg)]"
        >
          从体验设计到产品落地
        </p>
      </div>

      {isDesktop ? (
        // Desktop — 3-col grid, mouse hover drives each visual
        <div data-reveal className="grid grid-cols-3 gap-4 py-4">
          {cards.map((c) => (
            <HeroCard key={c.tone} tone={c.tone} title={c.title}>
              <c.Visual />
            </HeroCard>
          ))}
        </div>
      ) : (
        // Mobile — card stack, drag to advance
        <div data-reveal className="py-4">
          <div className="mx-auto w-[200px] select-none">
            <Swiper
              modules={[EffectCards]}
              effect="cards"
              grabCursor
              cardsEffect={{ perSlideOffset: 8, perSlideRotate: 2, slideShadows: false }}
              onSlideChange={(s) => setActive(s.activeIndex)}
              className="[&_.swiper-wrapper]:cursor-grab [&_.swiper-wrapper]:active:cursor-grabbing"
            >
              {cards.map((c, i) => (
                <SwiperSlide key={c.tone}>
                  <HeroCard tone={c.tone} title={c.title}>
                    <c.Visual
                      state={playedOnMount && i === active ? "hover" : "rest"}
                      playSequence
                    />
                  </HeroCard>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      )}
    </section>
  );
}
