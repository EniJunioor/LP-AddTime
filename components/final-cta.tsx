"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Calendar, Clock, Shield, Gift, Timer } from "lucide-react"

export function FinalCta() {
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 14,
    minutes: 30,
    seconds: 45,
  })

  const whatsappUrl = "https://wa.me/5511999999999?text=Olá! Quero conhecer o sistema ADDtime!"

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 }
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <section className="py-24 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-white/[0.05] [mask-image:linear-gradient(0deg,transparent,black,transparent)]"></div>

      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* Countdown timer */}
          <div className="text-center mb-12">
            <Badge className="bg-orange-500 text-white px-6 py-3 text-sm font-medium mb-6 border-0 animate-pulse">
              <Gift className="mr-2 h-4 w-4" />
              Oferta Especial - Tempo Limitado
            </Badge>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8 max-w-md mx-auto">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Timer className="h-5 w-5 text-orange-300" />
                <span className="text-orange-300 font-medium">Esta oferta expira em:</span>
              </div>
              <div className="grid grid-cols-4 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold">{timeLeft.days.toString().padStart(2, "0")}</div>
                  <div className="text-xs text-blue-200">Dias</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">{timeLeft.hours.toString().padStart(2, "0")}</div>
                  <div className="text-xs text-blue-200">Horas</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">{timeLeft.minutes.toString().padStart(2, "0")}</div>
                  <div className="text-xs text-blue-200">Min</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">{timeLeft.seconds.toString().padStart(2, "0")}</div>
                  <div className="text-xs text-blue-200">Seg</div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Quer ver como tudo isso funciona <span className="text-blue-200">em poucos minutos?</span>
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
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-300 rounded-full"></div>
                  <span className="text-blue-100">Ver o sistema funcionando na prática</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-300 rounded-full"></div>
                  <span className="text-blue-100">Tirar todas as suas dúvidas</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-300 rounded-full"></div>
                  <span className="text-blue-100">Receber proposta personalizada</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-300 rounded-full"></div>
                  <span className="text-blue-100">Conhecer cases de sucesso similares</span>
                </div>
              </div>

              <div className="bg-green-500/20 border border-green-400/30 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Gift className="h-5 w-5 text-green-300" />
                  <span className="font-semibold text-green-300">Bônus Exclusivo</span>
                </div>
                <p className="text-green-100 text-sm">
                  Primeiro mês gratuito para contratações até o final desta semana
                </p>
              </div>
            </div>

            {/* Guarantee and features */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 text-slate-800">
                <div className="flex items-center gap-3 mb-4">
                  <Shield className="h-6 w-6 text-green-600" />
                  <h4 className="font-bold text-lg">Garantia Total</h4>
                </div>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    30 dias de garantia ou seu dinheiro de volta
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    Implementação garantida em 24h
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    Suporte técnico incluído
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    Treinamento completo da equipe
                  </li>
                </ul>
              </div>

              <div className="text-center">
                <div className="bg-white/20 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-10 w-10 text-white" />
                </div>
                <div className="text-xl font-bold mb-2">Implantação em até 24h</div>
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
