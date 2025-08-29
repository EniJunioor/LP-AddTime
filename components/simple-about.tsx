import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Award, MapPin, Users, Calendar, Target } from 'lucide-react'

export function SimpleAbout() {
  const whatsappUrl = "https://wa.me/5511999999999?text=Olá! Quero conhecer mais sobre o ADDtime!"

  return (
    <section id="sobre" className="py-12 md:py-24 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10 hidden md:block">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-800/50 to-blue-600/50"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 md:mb-16">
            <Badge className="bg-white/20 text-white px-4 md:px-6 py-2 md:py-3 text-xs md:text-sm font-medium mb-4 md:mb-6 border-0 rounded-full">
              <Award className="mr-2 h-3 w-3 md:h-4 md:w-4" />
              5 Anos de Experiência
            </Badge>
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 leading-tight">
              Sobre Nós
            </h2>
            <p className="text-lg md:text-xl text-blue-100 mb-6 md:mb-8 leading-relaxed max-w-3xl mx-auto">
              Mais de 5 anos conectando empresas à nova era do controle de ponto digital!
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 md:gap-16 items-center mb-8 md:mb-16">
            {/* Content */}
            <div className="space-y-4 md:space-y-6">
              <div className="text-blue-100 leading-relaxed space-y-3 md:space-y-4 text-base md:text-lg">
                <p>
                  A ADDtime começou como uma solução inovadora para empresas que buscavam 
                  agilidade e simplicidade no controle de ponto. Ao longo dos anos, nos consolidamos 
                  como referência na distribuição de tecnologia para gestão de pessoas.
                </p>
                
                <p>
                  Atendemos mercados, empresas e organizações de todos os tamanhos com foco em 
                  qualidade, tecnologia ágil e preços competitivos.
                </p>

                <p>
                  Nossa missão é oferecer soluções que transformam negócios, garantindo produtos 
                  e parcerias de confiança para crescer juntos.
                </p>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3 text-blue-100 text-base md:text-lg">
                <MapPin className="h-4 w-4 md:h-5 md:w-5" />
                <span>Franca-SP • Tecnologia 100% brasileira</span>
              </div>
            </div>

            {/* Image */}
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl md:rounded-3xl p-4 md:p-6">
                <img
                  src="/placeholder.svg?height=400&width=600&text=Escritório+ADDtime"
                  alt="Escritório da ADDtime"
                  className="w-full h-48 md:h-80 object-cover rounded-xl md:rounded-2xl"
                />
                <div className="text-center mt-3 md:mt-4">
                  <p className="text-white font-medium text-sm md:text-base">Nossa sede em Franca-SP</p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-12 md:mb-16">
            <div className="text-center">
              <div className="bg-white/10 rounded-xl md:rounded-2xl p-4 md:p-6 mb-3 md:mb-4">
                <Users className="h-6 w-6 md:h-8 md:w-8 mx-auto mb-2" />
                <div className="text-2xl md:text-3xl font-bold text-white mb-1 md:mb-2">500+</div>
                <div className="text-blue-200 text-xs md:text-sm">Empresas Atendidas</div>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-white/10 rounded-xl md:rounded-2xl p-4 md:p-6 mb-3 md:mb-4">
                <Calendar className="h-6 w-6 md:h-8 md:w-8 mx-auto mb-2" />
                <div className="text-2xl md:text-3xl font-bold text-white mb-1 md:mb-2">24h</div>
                <div className="text-blue-200 text-xs md:text-sm">Implementação</div>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-white/10 rounded-xl md:rounded-2xl p-4 md:p-6 mb-3 md:mb-4">
                <Award className="h-6 w-6 md:h-8 md:w-8 mx-auto mb-2" />
                <div className="text-2xl md:text-3xl font-bold text-white mb-1 md:mb-2">5</div>
                <div className="text-blue-200 text-xs md:text-sm">Anos no Mercado</div>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-white/10 rounded-xl md:rounded-2xl p-4 md:p-6 mb-3 md:mb-4">
                <Target className="h-6 w-6 md:h-8 md:w-8 mx-auto mb-2" />
                <div className="text-2xl md:text-3xl font-bold text-white mb-1 md:mb-2">99%</div>
                <div className="text-blue-200 text-xs md:text-sm">Satisfação</div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Button
              size="lg"
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 md:px-10 py-3 md:py-4 text-base md:text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              asChild
            >
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-4 w-4 md:h-5 md:w-5" />
                Transforme seu Negócio
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
