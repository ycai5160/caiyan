import type { Metadata } from "next";
import AiWorkflow from "@/components/hero/AiWorkflow";
import DesignPreview from "@/components/hero/DesignPreview";
import HeroCard from "@/components/hero/HeroCard";
import PaperStack from "@/components/hero/PaperStack";

export const metadata: Metadata = {
  title: "Components · 蔡言",
  description: "Component system preview — hero card states, tones, and interior visuals.",
};

/**
 * Component system preview. Renders each component in isolation so states can
 * be reviewed without hovering. New sections should follow the same pattern:
 * a titled `<Section>` with one `<Slot>` per state / variant.
 */
export default function SystemPage() {
  return (
    <main className="min-h-screen bg-white px-10 py-16 text-[#2a2a2a]">
      <header className="mb-16 max-w-3xl">
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#898989]">
          Component System
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-jakarta)] text-[40px] font-semibold leading-none tracking-[-0.03em]">
          Hero card
        </h1>
        <p className="mt-3 text-sm text-[#6f6d66]">
          Purple hero card (需求分析与问题定义) in both states, side by side.
          Papers use the same `PaperStack` component with a forced `state` prop.
        </p>
      </header>

      <Section title="Purple · default vs hover">
        <Slot label="Default">
          <HeroCard tone="purple" title="需求分析与问题定义">
            <PaperStack state="rest" />
          </HeroCard>
        </Slot>
        <Slot label="Hover">
          <HeroCard tone="purple" title="需求分析与问题定义">
            <PaperStack state="hover" />
          </HeroCard>
        </Slot>
      </Section>

      <Section title="Blue · default vs hover">
        <Slot label="Default">
          <HeroCard tone="blue" title="交互设计与规范">
            <DesignPreview state="rest" />
          </HeroCard>
        </Slot>
        <Slot label="Hover">
          <HeroCard tone="blue" title="交互设计与规范">
            <DesignPreview state="hover" />
          </HeroCard>
        </Slot>
      </Section>

      <Section title="Green · default vs hover">
        <Slot label="Default">
          <HeroCard tone="green" title="AI 工作流">
            <AiWorkflow state="rest" />
          </HeroCard>
        </Slot>
        <Slot label="Hover">
          <HeroCard tone="green" title="AI 工作流">
            <AiWorkflow state="hover" />
          </HeroCard>
        </Slot>
      </Section>

      <Section title="Tones">
        <Slot label="Purple">
          <HeroCard tone="purple" title="需求分析与问题定义" />
        </Slot>
        <Slot label="Blue">
          <HeroCard tone="blue" title="交互设计与规范">
            <DesignPreview />
          </HeroCard>
        </Slot>
        <Slot label="Green">
          <HeroCard tone="green" title="AI 工作流">
            <AiWorkflow />
          </HeroCard>
        </Slot>
      </Section>

      <Section title="Toolbar icons — /design-toolbar (Figma 476:850)">
        {TOOLBAR_ICONS.map((name) => (
          <IconChip key={name} name={name} />
        ))}
      </Section>
    </main>
  );
}

const TOOLBAR_ICONS = [
  "tool-01.svg",
  "tool-02.svg",
  "tool-03.svg",
  "tool-04.svg",
  "tool-05.svg",
  "tool-06.svg",
  "tool-07.svg",
  "chevron-01.svg",
  "chevron-02.svg",
  "chevron-03.svg",
  "chevron-04.svg",
  "dev-mode.svg",
];

function IconChip({ name }: { name: string }) {
  return (
    <div className="flex w-[96px] flex-col items-center gap-2">
      <div className="flex h-16 w-16 items-center justify-center rounded-md border border-[#ececec] bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/design-toolbar/${name}`}
          alt={name}
          width={32}
          height={32}
          style={{ display: "block" }}
        />
      </div>
      <p className="font-mono text-[10px] tracking-tight text-[#898989]">{name}</p>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-16">
      <h2 className="mb-6 text-sm font-medium text-[#6f6d66]">{title}</h2>
      <div className="flex flex-wrap gap-8">{children}</div>
    </section>
  );
}

/**
 * Fixed-width preview slot that matches the 200px card the Figma design was
 * authored on. Keeps the paper positions & blob math pixel-accurate.
 */
function Slot({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="w-[200px]">{children}</div>
      <p className="mt-3 text-[11px] font-medium tracking-[0.02em] text-[#898989]">
        {label}
      </p>
    </div>
  );
}
