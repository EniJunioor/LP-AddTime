"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MessageCircle, Clock, Smartphone, Play, Mail, CheckCircle } from "lucide-react"

export function Hero() {
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const whatsappUrl = "https://wa.me/5511999999999?text=Olá! Quero conhecer o ADDtime e ver como funciona na prática!"

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
    // Here you would typically send the email to your backend
  }

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center overflow-hidden pt-20">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10"></div>
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-blue-100/50 to-transparent rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-gradient-to-tr from-orange-100/50 to-transparent rounded-full blur-3xl -z-10"></div>

      <div className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-10">
            <div className="space-y-6">
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
                Controle de ponto <span className="text-blue-600">inteligente,</span>,{" "}
                <span className="text-blue-500">Rápido</span> e <span className="text-blue-400">sem complicação</span>
              </h1>

              <p className="text-xl text-slate-600 leading-relaxed max-w-lg">
                Sua empresa está pronta para o digital em até 24h, com suporte real e tecnologia acessível.
              </p>
            </div>

            {/* Email capture form */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
              <h3 className="font-semibold text-slate-800 mb-4">Conheça nosso sistema</h3>
              {!isSubmitted ? (
                <form onSubmit={handleEmailSubmit} className="flex gap-3">
                  <Input
                    type="email"
                    placeholder="Seu melhor email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1"
                    required
                  />
                  <Button type="submit" className="bg-orange-500 hover:bg-orange-600 text-white px-6">
                    <Mail className="mr-2 h-4 w-4" />
                    Enviar
                  </Button>
                </form>
              ) : (
                <div className="text-center py-4">
                  <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-2" />
                  <p className="text-green-600 font-medium">Email enviado! Verifique sua caixa de entrada.</p>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                asChild
              >
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Conheça nosso sistema!
                </a>
              </Button>
            </div>

            {/* Trust logos */}
            <div className="flex items-center gap-4 pt-6 pb-4">
              <span className="text-sm text-slate-500">Confiado por:</span>
              <div className="flex items-center gap-4 opacity-60">
                <img src="/LogoAddtime.png" alt="ADDtime" className="h-6" />
                <img src="/placeholder.svg?height=24&width=80&text=Cliente+1" alt="Cliente" className="h-6 grayscale" />
                <img src="/placeholder.svg?height=24&width=80&text=Cliente+2" alt="Cliente" className="h-6 grayscale" />
              </div>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap items-center gap-6 pt-4">
              <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 shadow-sm">
                <Clock className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-medium text-slate-700">Setup em 24h</span>
              </div>
              <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 shadow-sm">
                <Smartphone className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-medium text-slate-700">100% Digital</span>
              </div>
              <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 shadow-sm">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium text-slate-700">Garantia 30 dias</span>
              </div>
            </div>
          </div>

          {/* Visual mockup with video */}
          <div className="relative">
            <div className="bg-white rounded-3xl shadow-2xl p-8 transform hover:rotate-0 transition-all duration-500 rotate-2">
              {/* Video placeholder */}
              <div className="relative bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 mb-6 overflow-hidden">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="relative z-10 flex items-center justify-center h-48">
                  <Button className="bg-white/20 hover:bg-white/30 text-white rounded-full w-16 h-16 p-0">
                    <Play className="h-8 w-8 ml-1" />
                  </Button>
                </div>
                <div className="relative z-10 text-white text-center">
                  <h4 className="font-bold text-lg mb-2">Veja o ADDtime em ação</h4>
                  <p className="text-blue-100 text-sm">Demonstração de 2 minutos</p>
                </div>
              </div>

              {/* App mockup */}
              <div className="space-y-4">
                <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-4 text-white">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold">ADDtime App</h3>
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  </div>
                  <div className="bg-white/20 rounded-lg p-3 mb-3">
                    <div className="text-xs opacity-90">Último registro</div>
                    <div className="font-bold">08:00 - Entrada</div>
                  </div>
                  <Button className="w-full bg-white text-blue-600 hover:bg-gray-100 text-sm">
                    <Clock className="mr-2 h-4 w-4" />
                    Registrar Ponto
                  </Button>
                </div>

                {/* Dashboard preview */}
                <div className="bg-slate-50 rounded-xl p-4">
                  <h4 className="font-semibold text-slate-800 mb-3 text-sm">Dashboard Completo</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white rounded-lg p-3 text-center shadow-sm">
                      <div className="text-xl font-bold text-blue-600">156</div>
                      <div className="text-xs text-slate-600">Funcionários</div>
                    </div>
                    <div className="bg-white rounded-lg p-3 text-center shadow-sm">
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
