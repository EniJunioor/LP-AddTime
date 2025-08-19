import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Calendar, Shield, CheckCircle, Zap } from "lucide-react"

export function SimpleCTA() {
  const whatsappUrl = "https://wa.me/5511999999999?text=Olá! Quero conhecer o sistema ADDtime!"

  return (
    <section className="py-24 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-white/[0.05] [mask-image:linear-gradient(0deg,transparent,black,transparent)]"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="bg-orange-500 text-white px-6 py-3 text-sm font-medium mb-6 border-0 rounded-full">
              <Calendar className="mr-2 h-4 w-4" />
              Sistema Completo
            </Badge>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Pronto para <span className="text-blue-200">modernizar</span> seu controle de ponto?
            </h2>
            <p className="text-xl text-blue-100 leading-relaxed max-w-3xl mx-auto">
              Fale agora com um especialista ADDtime e descubra como ativar sua solução ainda hoje.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
            {/* Demo info */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <Calendar className="h-8 w-8 text-blue-200" />
                <h3 className="text-2xl font-bold">Sistema Personalizado</h3>
              </div>

              <div className="space-y-4 mb-8">
                {[
                  "Ver o sistema funcionando na prática",
                  "Tirar todas as suas dúvidas",
                  "Receber proposta personalizada",
                  "Conhecer cases de sucesso similares",
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-300 rounded-full"></div>
                    <span className="text-blue-100">{item}</span>
                  </div>
                ))}
              </div>

              <div className="bg-green-500/20 border border-green-400/30 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="h-5 w-5 text-green-300" />
                  <span className="font-semibold text-green-300">Setup Rápido</span>
                </div>
                <p className="text-green-100 text-sm">Implementação completa em até 24 horas</p>
              </div>
            </div>

            {/* Guarantee and features */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 text-slate-800">
                <div className="flex items-center gap-3 mb-4">
                  <Shield className="h-6 w-6 text-green-600" />
                  <h4 className="font-bold text-lg">Por que escolher o ADDtime?</h4>
                </div>
                <div className="space-y-3">
                  {[
                    "Implementação garantida em 24h",
                    "Suporte técnico incluído",
                    "Treinamento completo da equipe",
                    "Tecnologia 100% brasileira",
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-center">
                <div className="bg-white/20 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="h-10 w-10 text-white" />
                </div>
                <div className="text-xl font-bold mb-2">Atendimento Personalizado</div>
                <div className="text-blue-200">Suporte completo incluído</div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Button
              size="lg"
              className="bg-white text-blue-600 hover:bg-blue-50 px-12 py-6 text-xl font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 mb-4"
              asChild
            >
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-3 h-6 w-6" />
                Conheça nosso sistema!
              </a>
            </Button>

            <p className="text-blue-200 text-sm">Sem compromisso • Sistema completo • Resposta imediata</p>
          </div>
        </div>
      </div>
    </section>
  )
}
