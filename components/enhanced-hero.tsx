"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Clock, Smartphone, Play, Mail, CheckCircle, ArrowRight, Zap } from "lucide-react"

export function EnhancedHero() {
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [currentStat, setCurrentStat] = useState(0)

  const whatsappUrl = "https://wa.me/5511999999999?text=Olá! Quero conhecer o ADDtime e ver como funciona na prática!"

  const stats = [
    { number: "500+", label: "Empresas" },
    { number: "24h", label: "Setup" },
    { number: "99%", label: "Satisfação" },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % stats.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsLoading(false)
    setIsSubmitted(true)
  }

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center overflow-hidden pt-20">
      {/* Enhanced background decoration */}
      <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10"></div>
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-blue-100/50 to-transparent rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-gradient-to-tr from-orange-100/50 to-transparent rounded-full blur-3xl -z-10 animate-pulse"></div>

      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-4 h-4 bg-blue-400 rounded-full animate-bounce opacity-60"></div>
      <div
        className="absolute top-40 right-20 w-3 h-3 bg-orange-400 rounded-full animate-bounce opacity-60"
        style={{ animationDelay: "1s" }}
      ></div>
      <div
        className="absolute bottom-40 left-20 w-2 h-2 bg-blue-500 rounded-full animate-bounce opacity-60"
        style={{ animationDelay: "2s" }}
      ></div>

      <div className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Enhanced Content */}
          <div className="space-y-10">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <Badge className="bg-orange-100 text-orange-800 px-4 py-2 text-sm font-medium border-0 animate-pulse">
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Experimente Grátis por 7 dias
                </Badge>
                <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    Online agora
                  </div>
                </div>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
                Controle de ponto <span className="text-blue-600 animate-pulse">inteligente</span>,{" "}
                <span className="text-blue-500">rápido</span> e <span className="text-blue-400">sem complicação</span>
              </h1>

              <p className="text-xl text-slate-600 leading-relaxed max-w-lg">
                Sua empresa está pronta para o digital em até 24h, com suporte real e tecnologia acessível.
              </p>

              {/* Animated stats */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600 transition-all duration-500">
                      {stats[currentStat].number}
                    </div>
                    <div className="text-xs text-slate-600">{stats[currentStat].label}</div>
                  </div>
                  <div className="flex gap-1">
                    {stats.map((_, index) => (
                      <div
                        key={index}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          index === currentStat ? "bg-blue-600 w-6" : "bg-slate-300"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced email capture form */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200 transform hover:scale-105 transition-all duration-300">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="h-5 w-5 text-orange-500" />
                <h3 className="font-semibold text-slate-800">Sistema completo em 2 minutos</h3>
              </div>

              {!isSubmitted ? (
                <form onSubmit={handleEmailSubmit} className="space-y-3">
                  <div className="flex gap-3">
                    <Input
                      type="email"
                      placeholder="Seu melhor email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="flex-1 border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                      required
                      disabled={isLoading}
                    />
                    <Button
                      type="submit"
                      className="bg-orange-500 hover:bg-orange-600 text-white px-6 min-w-[100px]"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <>
                          <Mail className="mr-2 h-4 w-4" />
                          Enviar
                        </>
                      )}
                    </Button>
                  </div>
                  <p className="text-xs text-slate-500">✓ Sem spam ✓ Resposta em até 5 minutos</p>
                </form>
              ) : (
                <div className="text-center py-4">
                  <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-2 animate-bounce" />
                  <p className="text-green-600 font-medium">Email enviado! Verifique sua caixa de entrada.</p>
                  <p className="text-xs text-slate-500 mt-1">Responderemos em até 5 minutos</p>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 group"
                asChild
              >
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Conheça nosso sistema!
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
            </div>

            {/* Enhanced trust indicators */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 shadow-sm hover:shadow-md transition-all duration-300">
                <Clock className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-medium text-slate-700">Setup em 24h</span>
              </div>
              <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 shadow-sm hover:shadow-md transition-all duration-300">
                <Smartphone className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-medium text-slate-700">100% Digital</span>
              </div>
              <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 shadow-sm hover:shadow-md transition-all duration-300">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium text-slate-700">Garantia 30 dias</span>
              </div>
            </div>
          </div>

          {/* Enhanced visual mockup */}
          <div className="relative">
            <div className="bg-white rounded-3xl shadow-2xl p-8 transform hover:rotate-0 transition-all duration-500 rotate-2 hover:scale-105">
              {/* Enhanced video placeholder */}
              <div className="relative bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 mb-6 overflow-hidden group cursor-pointer">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-300"></div>
                <div className="relative z-10 flex items-center justify-center h-48">
                  <Button className="bg-white/20 hover:bg-white/30 text-white rounded-full w-16 h-16 p-0 group-hover:scale-110 transition-all duration-300">
                    <Play className="h-8 w-8 ml-1" />
                  </Button>
                </div>
                <div className="relative z-10 text-white text-center">
                  <h4 className="font-bold text-lg mb-2">Veja o ADDtime em ação</h4>
                  <p className="text-blue-100 text-sm">Demonstração de 2 minutos</p>
                </div>
                <div className="absolute bottom-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full animate-pulse">
                  NOVO
                </div>
              </div>

              {/* Enhanced app mockup */}
              <div className="space-y-4">
                <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-4 text-white transform hover:scale-105 transition-all duration-300">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold">ADDtime App</h3>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="text-xs">Online</span>
                    </div>
                  </div>
                  <div className="bg-white/20 rounded-lg p-3 mb-3 hover:bg-white/30 transition-all duration-300">
                    <div className="text-xs opacity-90">Último registro</div>
                    <div className="font-bold">08:00 - Entrada</div>
                    <div className="text-xs opacity-75">📍 Escritório Central</div>
                  </div>
                  <Button className="w-full bg-white text-blue-600 hover:bg-gray-100 text-sm group">
                    <Clock className="mr-2 h-4 w-4 group-hover:animate-spin" />
                    Registrar Ponto
                  </Button>
                </div>

                {/* Enhanced dashboard preview */}
                <div className="bg-slate-50 rounded-xl p-4 hover:bg-slate-100 transition-all duration-300">
                  <h4 className="font-semibold text-slate-800 mb-3 text-sm">Dashboard Completo</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white rounded-lg p-3 text-center shadow-sm hover:shadow-md transition-all duration-300 transform hover:scale-105">
                      <div className="text-xl font-bold text-blue-600">156</div>
                      <div className="text-xs text-slate-600">Funcionários</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 text-center shadow-sm hover:shadow-md transition-all duration-300 transform hover:scale-105">
                      <div className="text-xl font-bold text-green-600">98%</div>
                      <div className="text-xs text-slate-600">Presença</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
