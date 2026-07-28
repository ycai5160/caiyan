/**
 * Homepage footer (Figma node 312:572).
 *
 * Two stacked lines — email · copyright — centered, muted, pt-32 gap-8.
 * Kept as its own component so the legacy `Footer.tsx` used by the case-study
 * routes stays untouched.
 */
export default function SiteFooter() {
  return (
    <footer className="flex w-full flex-col items-center justify-center gap-2 pt-16 text-center text-[12px] font-medium leading-[18px] text-[color:var(--fx-fg-muted)]">
      <a
        href="mailto:17600131580@163.com"
        className="whitespace-nowrap transition-colors hover:text-[color:var(--fx-fg)]"
      >
        17600131580@163.com
      </a>
      <p className="whitespace-nowrap">© 2026 蔡言</p>
    </footer>
  );
}
