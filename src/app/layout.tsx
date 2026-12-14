import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Geist, Plus_Jakarta_Sans, Noto_Sans_SC } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";

// CJK font. Google Fonts splits Noto Sans SC by unicode-range so the browser
// only downloads the subranges with glyphs used on the page — vastly cheaper
// than shipping full-weight PingFang TTFs. Variable name is kept as
// `--pingfang-sc` so existing CSS/components don't need to change; the
// fallback chain in globals.css still names "PingFang SC" first for systems
// that have it locally. Weights match what the UI actually uses: 400 (body
// default), 500, 600, 700, 900.
const pingFang = Noto_Sans_SC({
  // CJK fonts have too many unicode-range chunks to preload sensibly; the
  // browser lazy-fetches only the subranges whose glyphs appear on the page.
  // `subsets: ["latin"]` ensures the Latin unicode-range chunks are included
  // too — without it, Latin text would fall back to system fonts.
  preload: false,
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "700", "900"],
  variable: "--pingfang-sc",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--geist-sans",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "蔡言 · UXUI设计师",
  description: "蔡言个人作品集 — UXUI 设计师 / 创意开发者",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="zh-CN"
      className={`${pingFang.variable} ${geist.variable} ${plusJakarta.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var d=document.documentElement;d.classList.add('reveal-pending');setTimeout(function(){d.classList.remove('reveal-pending')},1500)})();",
          }}
        />
      </head>
      <body>
        <LenisProvider>{children}</LenisProvider>
        <Analytics />
      </body>
    </html>
  );
}
