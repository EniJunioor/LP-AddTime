import { MinimalHero } from "@/components/hero-minimo"
import { SimpleBenefits } from "@/components/beneficios-simples"
import { BeautifulPricing } from "@/components/planos-cartoes"
import { SimpleAbout } from "@/components/sobre-simples"
import { WhatsAppButton } from "@/components/botao-whatsapp"
import { ExitPopup } from "@/components/popup-saida"
import { InfiniteClientsCarousel } from "@/components/carrossel-clientes-infinito"
import { AnimatedHeader } from "@/components/cabecalho-animado"
import { Footer } from "@/components/rodape"


export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <AnimatedHeader />
      <MinimalHero />
      <InfiniteClientsCarousel />
      <SimpleBenefits />
      <BeautifulPricing />
      <SimpleAbout />
      <Footer />
      <WhatsAppButton />
      <ExitPopup />
    </main>
  )
}
