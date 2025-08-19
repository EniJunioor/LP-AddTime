"use client"

import Image from "next/image";

export function Hero() {
  return (
    <>
      <Image
        className="dark:invert"
        src="/next.svg"
        alt="Next.js logo"
        width={180}
        height={38}
        priority
      />
      <ol className="list-inside list-decimal text-sm/6 text-center sm:text-left font-[family-name:var(--font-geist-mono)]">
        <li className="mb-2 tracking-[-.01em]">
          Comece editando{" "}
          <code className="bg-black/[.05] dark:bg-white/[.06] px-1 py-0.5 rounded font-[family-name:var(--font-geist-mono)] font-semibold">
            app/page.tsx
          </code>
          .
        </li>
        <li className="tracking-[-.01em]">
          Salve e veja suas mudanças instantaneamente.
        </li>
      </ol>
    </>
  );
}
