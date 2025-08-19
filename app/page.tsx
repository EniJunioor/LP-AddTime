// app/page.tsx
import { CtaButtons } from "@/components/cta-buttons";
import { DesktopFooter } from "@/components/desktop-footer";
import { Hero } from "@/components/hero";
import { MobileFooter } from "@/components/mobile-footer";
import { PlansCarousel } from "@/components/plans-carousel";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-between min-h-screen p-8 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-8 items-center sm:items-start text-center sm:text-left">
        <Hero />
        <CtaButtons />
        <PlansCarousel />
      </main>

      {/* Renderiza o rodapé correto para cada tamanho de tela */}
      <DesktopFooter />
      <MobileFooter />
    </div>
  );
}
