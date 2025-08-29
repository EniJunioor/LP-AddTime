"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle, ArrowRight, Clock, MapPin, CheckCircle, User, Smartphone } from 'lucide-react'
import { useState, useEffect } from "react"

export function MinimalHero() {
  const [currentStep, setCurrentStep] = useState(0)
  const [isRecording, setIsRecording] = useState(false)
  const [currentTime, setCurrentTime] = useState("14:30")
  const whatsappUrl = "https://wa.me/5511999999999?text=Olá! Quero conhecer o AddTime e ver como funciona na prática!"

  // Simular mudança de horário
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date()
      setCurrentTime(now.toLocaleTimeString('pt-BR', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: false 
      }))
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  // Simular interação do usuário
  useEffect(() => {
    const stepTimer = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev === 0) {
          setIsRecording(true)
          setTimeout(() => setIsRecording(false), 2000)
          return 1
        } else if (prev === 1) {
          return 2
        } else {
          return 0
        }
      })
    }, 4000)
    return () => clearInterval(stepTimer)
  }, [])

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-50 flex items-center overflow-hidden">
      {/* Minimal background decoration */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-30 animate-pulse hidden md:block"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-40 hidden md:block"></div>
      
      {/* Floating elements */}
      <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-400 rounded-full animate-bounce opacity-60 hidden md:block"></div>
      <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-blue-500 rounded-full animate-bounce opacity-40 hidden md:block" style={{ animationDelay: '1s' }}></div>

      <div className="container mx-auto px-4 pt-16 md:pt-32 pb-12 md:pb-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-12 md:gap-16 items-center">
            {/* Left side - Content (3 columns) */}
            <div className="lg:col-span-3 space-y-6 md:space-y-10 order-first">
              {/* Badge */}
              <div className="animate-fade-in">
                
              </div>

              {/* Main heading */}
              <div className="space-y-4 md:space-y-8 animate-fade-in-up mb-1 md:mb-0 px-2 sm:px-0 py-3 sm:py-0" style={{ animationDelay: '200ms' }}>
                <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-slate-900 leading-tight">
                  Controle de ponto{" "}
                  <span className="text-blue-600">inteligente</span>,
                  <br className="hidden sm:block" />
                  <span className="text-blue-500">rápido</span> e sem{" "}
                  <span className="text-blue-400">complicação</span>
                </h1>
                
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-600 leading-relaxed">
                  Sua empresa está pronta para o digital em até 24h, com suporte real
                  e tecnologia acessível.
                </p>
              </div>

              {/* CTA Button - Desktop/Tablet only */}
              <div className="hidden md:block animate-fade-in-up" style={{ animationDelay: '600ms' }}>
                <Button
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 md:px-16 py-6 md:py-8 text-lg md:text-2xl font-semibold rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 group w-full md:w-auto"
                  asChild
                >
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 md:mr-4 h-5 md:h-8 w-5 md:w-8" />
                    Conheça nosso sistema!
                    <ArrowRight className="ml-2 md:ml-4 h-4 md:h-6 w-4 md:w-6 group-hover:translate-x-1 transition-transform" />
                  </a>
                </Button>
              </div>
            </div>

            {/* Right side - Interactive Mockup */}
            <div className="lg:col-span-2 animate-fade-in-up order-last lg:order-last mt-12 lg:mt-0" style={{ animationDelay: '800ms' }}>
              <div className="relative transform hover:scale-105 transition-all duration-500">
                {/* Phone Frame */}
                <div className="relative mx-auto w-64 md:w-80">
                  {/* Phone Body */}
                  <div className="relative bg-slate-900 rounded-[3rem] p-2 shadow-2xl">
                    {/* Screen */}
                    <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-[2.5rem] overflow-hidden relative">
                      {/* Status Bar */}
                      <div className="flex items-center justify-between px-6 py-2 text-white text-xs">
                        <span>{currentTime}</span>
                        <div className="flex items-center gap-1">
                          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                          <span>Add Time</span>
                        </div>
                      </div>

                      {/* App Content */}
                      <div className="px-6 pb-6">
                        {currentStep === 0 && (
                          <div className="text-center py-8">
                            <User className="h-16 w-16 mx-auto mb-4 text-blue-200" />
                            <h3 className="text-white font-bold text-lg mb-2">Bem-vindo ao Add Time</h3>
                            <p className="text-blue-200 text-sm">Toque para registrar seu ponto</p>
                            <div className="mt-6 bg-white/20 rounded-full p-4 w-fit mx-auto animate-pulse">
                              <Clock className="h-8 w-8 text-white" />
                            </div>
                          </div>
                        )}

                        {currentStep === 1 && (
                          <div className="space-y-4 py-6">
                            <div className="text-center">
                              <Clock className={`h-12 w-12 mx-auto mb-3 text-blue-200 ${isRecording ? "animate-spin" : ""}`} />
                              <div className="text-3xl font-bold text-white mb-1">{currentTime}</div>
                              <div className="text-blue-200 text-sm">Quinta-feira, 15 Nov</div>
                            </div>
                            
                            <Button
                              className={`w-full text-blue-600 font-bold py-4 rounded-xl transition-all duration-300 ${
                                isRecording 
                                  ? "bg-green-400 animate-pulse" 
                                  : "bg-white hover:bg-gray-100"
                              }`}
                              disabled={isRecording}
                            >
                              {isRecording ? "Registrando..." : "Registrar Saída"}
                            </Button>

                            {isRecording && (
                              <div className="bg-white/20 rounded-lg p-3 text-center">
                                <div className="flex items-center justify-center gap-2 text-white text-sm">
                                  <MapPin className="h-4 w-4" />
                                  <span>Localização confirmada</span>
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                        {currentStep === 2 && (
                          <div className="space-y-4 py-6">
                            <div className="text-center">
                              <CheckCircle className="h-12 w-12 mx-auto mb-3 text-green-400" />
                              <div className="text-xl font-bold text-white mb-1">Ponto Registrado!</div>
                              <div className="text-blue-200 text-sm">{currentTime} - Saída</div>
                            </div>
                            
                            <div className="bg-white/20 rounded-lg p-4 space-y-3">
                              <div className="flex items-center gap-3 text-white text-sm">
                                <MapPin className="h-4 w-4" />
                                <span>Escritório Central</span>
                              </div>
                              <div className="flex items-center gap-3 text-white text-sm">
                                <Clock className="h-4 w-4" />
                                <span>8h 30min trabalhadas</span>
                              </div>
                              <div className="flex items-center gap-3 text-white text-sm">
                                <CheckCircle className="h-4 w-4" />
                                <span>Dia completo registrado</span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Floating Elements */}
                  <div className="absolute -top-4 -right-4 bg-green-500 text-white rounded-full p-2 shadow-lg animate-bounce hidden md:flex">
                    <CheckCircle className="h-4 w-4" />
                  </div>
                  <div className="absolute -bottom-4 -left-4 bg-blue-500 text-white rounded-full p-2 shadow-lg animate-pulse hidden md:flex">
                    <Smartphone className="h-4 w-4" />
                  </div>
                </div>

                {/* App Features */}
                <div className="mt-8 grid grid-cols-3 gap-4 text-center">
                  <div className="bg-white rounded-xl p-3 shadow-lg">
                    <Clock className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                    <div className="text-xs font-medium text-slate-700">Tempo Real</div>
                  </div>
                  <div className="bg-white rounded-xl p-3 shadow-lg">
                    <MapPin className="h-6 w-6 text-green-600 mx-auto mb-2" />
                    <div className="text-xs font-medium text-slate-700">GPS</div>
                  </div>
                  <div className="bg-white rounded-xl p-3 shadow-lg">
                    <CheckCircle className="h-6 w-6 text-purple-600 mx-auto mb-2" />
                    <div className="text-xs font-medium text-slate-700">Seguro</div>
                  </div>
                </div>

                <div className="text-center mt-6">
                  <h3 className="text-base md:text-xl lg:text-2xl font-bold text-slate-900 mb-2 md:mb-3">App Add Time</h3>
                  <p className="text-xs md:text-sm lg:text-lg text-slate-600">Registro simples e rápido</p>
                </div>
              </div>
            </div>

            {/* CTA Button - Mobile only below mockup */}
            <div className="lg:col-span-3 order-last w-full block md:hidden">
              <div className="mt-6">
                <Button
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg font-semibold rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 group w-full"
                  asChild
                >
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Conheça nosso sistema!
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </Button>
              </div>
            </div>

          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes fade-in-up {
          from { 
            opacity: 0; 
            transform: translateY(30px); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }
        
        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out forwards;
        }
      `}</style>
    </section>
  )
}
