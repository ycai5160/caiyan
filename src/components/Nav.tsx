"use client";

import Link from "next/link";
import Image from "next/image";

export default function Nav() {
  return (
    <header className="flex items-center justify-between text-[14px] leading-4 font-medium text-[color:var(--fx-fg-muted)]">
      <Link
        href="/"
        aria-label="蔡言 · Home"
        className="w-[100px] tracking-tight"
      >
        蔡言
      </Link>

      <Link href="/" aria-label="Home" className="shrink-0">
        <Image
          src="/logo-mark.svg"
          alt=""
          width={64}
          height={34}
          priority
          className="h-[34px] w-16 object-contain"
        />
      </Link>

      <span className="w-[100px] text-right tracking-tight">
        UXUI设计师
      </span>
    </header>
  );
}
