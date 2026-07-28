import type { CSSProperties } from "react";

type Tone = "blue" | "purple" | "green";

const TONES: Record<Tone, { fg: string; bg: string; border: string }> = {
  blue:   { fg: "#0d99ff", bg: "#e5f4ff", border: "#eff8ff" },
  purple: { fg: "#9747ff", bg: "#f1e5ff", border: "#f7f0ff" },
  green:  { fg: "#14ae5c", bg: "#cff7d3", border: "#f0fff1" },
};

export default function SectionLabel({
  children,
  tone,
}: {
  children: React.ReactNode;
  tone: Tone;
}) {
  const t = TONES[tone];
  const style: CSSProperties = {
    color: t.fg,
    backgroundColor: t.bg,
    borderColor: t.border,
  };
  return (
    <span
      style={style}
      className="inline-flex items-center rounded-full border px-2.5 py-1.5 text-[12px] font-black leading-3"
    >
      {children}
    </span>
  );
}
