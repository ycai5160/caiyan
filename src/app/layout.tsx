import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Geist, Plus_Jakarta_Sans } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";

const pingFang = localFont({
  variable: "--pingfang-sc",
  display: "swap",
  src: [
    { path: "../../public/fonts/PingFang-ExtraLight.ttf", weight: "200", style: "normal" },
    { path: "../../public/fonts/PingFang-Light.ttf",      weight: "300", style: "normal" },
    { path: "../../public/fonts/PingFang-Regular.ttf",    weight: "400", style: "normal" },
    { path: "../../public/fonts/PingFang-Medium.ttf",     weight: "500", style: "normal" },
    { path: "../../public/fonts/PingFang-Bold.ttf",       weight: "700", style: "normal" },
    { path: "../../public/fonts/PingFang-Heavy.ttf",      weight: "900", style: "normal" },
  ],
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
        <link
          rel="preload"
          as="image"
          href="/hero/workflow-screenshot.png"
          fetchPriority="high"
        />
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
