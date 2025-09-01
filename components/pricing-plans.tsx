"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { CheckCircle, MessageCircle, Star, Users, Building, Zap, ChevronLeft, ChevronRight, X } from "lucide-react"
import { useState } from "react"

export function PricingPlans() {
  const whatsappUrl = "https://wa.me/5511999999999?text=Olá! Quero conhecer os planos do Add Time!"
  const [currentPlan, setCurrentPlan] = useState(0)

  const planGroups = [
    {
      title: "Plano para 10 funcionários",
      icon: <Users className="h-8 w-8" />,
      employees: "10 funcionários",
      color: "from-slate-700 to-slate-800",
      variants: [
        {
          key: "plano-1",
          name: "Básico",
          description: "Solução essencial para pequenas empresas",
          price: "R$ 189,00",
          originalPrice: "R$ 199,00",
          period: "/mês",
          pricePerEmployee: "R$ 18,90 por funcionário",
          popular: false,
          features: [
            { text: "Relógio de Ponto EVO 40", included: false },
            { text: "Instalação e configuração", included: true },
            { text: "Instalação remota", included: true },
            { text: "Garantia balcão", included: true },
            { text: "Garantia estendida 24 meses", included: false },
            { text: "Manutenção in loco", included: false },
            { text: "Software Time Pro", included: true },
            { text: "Assinatura digital", included: false },
            { text: "Treinamento inicial", included: true },
            { text: "Treinamento contínuo", included: false },
            { text: "Configuração do sistema", included: true },
            { text: "Suporte remoto", included: true },
            { text: "Terceirização", included: false },
          ],
        },
        {
          key: "plano-2",
          name: "Profissional",
          description: "Ideal para empresas em crescimento",
          price: "R$ 269,00",
          originalPrice: "R$ 284,00",
          period: "/mês",
          pricePerEmployee: "R$ 26,90 por funcionário",
          popular: false,
          features: [
            { text: "Relógio de Ponto EVO 40", included: true },
            { text: "Instalação e configuração", included: false },
            { text: "Instalação remota", included: true },
            { text: "Garantia balcão", included: true },
            { text: "Garantia estendida 24 meses", included: true },
            { text: "Manutenção in loco", included: false },
            { text: "Software Time Pro", included: true },
            { text: "Assinatura digital", included: true },
            { text: "Treinamento inicial", included: true },
            { text: "Treinamento contínuo", included: true },
            { text: "Configuração do sistema", included: true },
            { text: "Suporte remoto", included: true },
            { text: "Terceirização", included: false },
          ],
        },
        {
          key: "plano-3",
          name: "Premium",
          description: "Solução completa com suporte total",
          price: "R$ 349,00",
          originalPrice: "R$ 463,00",
          period: "/mês",
          pricePerEmployee: "R$ 34,90 por funcionário",
          popular: false,
          features: [
            { text: "Relógio de Ponto EVO 40", included: true },
            { text: "Instalação e configuração", included: true },
            { text: "Instalação remota", included: true },
            { text: "Garantia balcão", included: true },
            { text: "Garantia estendida 24 meses", included: true },
            { text: "Manutenção in loco", included: true },
            { text: "Software Time Pro", included: true },
            { text: "Assinatura digital", included: true },
            { text: "Treinamento inicial", included: true },
            { text: "Treinamento contínuo", included: true },
            { text: "Configuração do sistema", included: true },
            { text: "Suporte remoto", included: true },
            { text: "Terceirização", included: true },
          ],
        },
      ],
    },
    {
      title: "Plano para 30 funcionários",
      icon: <Building className="h-8 w-8" />,
      employees: "30 funcionários",
      color: "from-blue-500 to-blue-600",
      variants: [
        {
          key: "plano-1",
          name: "Essencial",
          description: "Controle básico para empresas médias",
          price: "R$ 387,00",
          originalPrice: "R$ 425,00",
          period: "/mês",
          pricePerEmployee: "R$ 12,90 por funcionário",
          popular: false,
          features: [
            { text: "Relógio de Ponto Facial", included: true },
            { text: "Instalação e configuração", included: true },
            { text: "Instalação remota", included: false },
            { text: "Garantia balcão", included: true },
            { text: "Garantia estendida 24 meses", included: true },
            { text: "Manutenção in loco", included: false },
            { text: "Software Time Pro", included: true },
            { text: "Assinatura digital", included: false },
            { text: "Treinamento inicial", included: true },
            { text: "Treinamento contínuo", included: false },
            { text: "Configuração do sistema", included: true },
            { text: "Suporte remoto", included: true },
            { text: "Terceirização", included: false },
          ],
        },
        {
          key: "plano-2",
          name: "Recomendado",
          description: "A escolha mais popular das empresas",
          price: "R$ 487,00",
          originalPrice: "R$ 447,00",
          period: "/mês",
          pricePerEmployee: "R$ 14,90 por funcionário",
          popular: true,
          features: [
            { text: "Relógio de Ponto EVO 40", included: true },
            { text: "Instalação e configuração", included: true },
            { text: "Instalação remota", included: true },
            { text: "Garantia balcão", included: true },
            { text: "Garantia estendida 24 meses", included: true },
            { text: "Manutenção in loco", included: true },
            { text: "Software Time Pro", included: true },
            { text: "Assinatura digital", included: true },
            { text: "Treinamento inicial", included: true },
            { text: "Treinamento contínuo", included: true },
            { text: "Configuração do sistema", included: true },
            { text: "Suporte remoto", included: true },
            { text: "Terceirização", included: false },
          ],
        },
        {
          key: "plano-3",
          name: "Enterprise",
          description: "Solução corporativa completa",
          price: "R$ 597,00",
          originalPrice: "R$ 900,00",
          period: "/mês",
          pricePerEmployee: "R$ 19,90 por funcionário",
          popular: false,
          features: [
            { text: "Relógio de Ponto EVO 50", included: true },
            { text: "Instalação e configuração", included: true },
            { text: "Instalação remota", included: true },
            { text: "Garantia balcão", included: true },
            { text: "Garantia estendida 36 meses", included: true },
            { text: "Manutenção in loco", included: true },
            { text: "Software Time Pro", included: true },
            { text: "Assinatura digital", included: true },
            { text: "Treinamento inicial", included: true },
            { text: "Treinamento contínuo", included: true },
            { text: "Configuração do sistema", included: true },
            { text: "Suporte remoto", included: true },
            { text: "Terceirização", included: true },
          ],
        },
      ],
    },
    {
      title: "Plano para 50 funcionários",
      icon: <Zap className="h-8 w-8" />,
      employees: "50 funcionários",
      color: "from-purple-600 to-purple-700",
      variants: [
        {
          key: "plano-1",
          name: "Starter",
          description: "Ideal para empresas em expansão",
          price: "R$ 495,00",
          originalPrice: "R$ 519,00",
          period: "/mês",
          pricePerEmployee: "R$ 9,90 por funcionário",
          popular: false,
          features: [
            { text: "Relógio de Ponto Facial", included: true },
            { text: "Instalação e configuração", included: true },
            { text: "Instalação remota", included: false },
            { text: "Garantia balcão", included: true },
            { text: "Garantia estendida 24 meses", included: true },
            { text: "Manutenção in loco", included: false },
            { text: "Software Time Pro", included: true },
            { text: "Assinatura digital", included: false },
            { text: "Treinamento inicial", included: true },
            { text: "Treinamento contínuo", included: false },
            { text: "Configuração do sistema", included: true },
            { text: "Suporte remoto", included: true },
            { text: "Terceirização", included: false },
          ],
        },
        {
          key: "plano-2",
          name: "Business",
          description: "Solução profissional para grandes equipes",
          price: "R$ 614,50",
          originalPrice: "R$ 644,00",
          period: "/mês",
          pricePerEmployee: "R$ 12,29 por funcionário",
          popular: false,
          features: [
            { text: "Relógio de Ponto EVO 50", included: true },
            { text: "Instalação e configuração", included: true },
            { text: "Instalação remota", included: true },
            { text: "Garantia balcão", included: true },
            { text: "Garantia estendida 24 meses", included: true },
            { text: "Manutenção in loco", included: true },
            { text: "Software Time Pro", included: true },
            { text: "Assinatura digital", included: true },
            { text: "Treinamento inicial", included: true },
            { text: "Treinamento contínuo", included: true },
            { text: "Configuração do sistema", included: true },
            { text: "Suporte remoto", included: true },
            { text: "Terceirização", included: false },
          ],
        },
        {
          key: "plano-3",
          name: "Corporate",
          description: "Experiência premium para grandes empresas",
          price: "R$ 899,50",
          originalPrice: "R$ 1.339,00",
          period: "/mês",
          pricePerEmployee: "R$ 17,99 por funcionário",
          popular: false,
          features: [
            { text: "Relógio de Ponto EVO 50", included: true },
            { text: "Instalação e configuração", included: true },
            { text: "Instalação remota", included: true },
            { text: "Garantia balcão", included: true },
            { text: "Garantia estendida 36 meses", included: true },
            { text: "Manutenção in loco", included: true },
            { text: "Software Time Pro", included: true },
            { text: "Assinatura digital", included: true },
            { text: "Treinamento inicial", included: true },
            { text: "Treinamento contínuo", included: true },
            { text: "Configuração do sistema", included: true },
            { text: "Suporte remoto", included: true },
            { text: "Terceirização", included: true },
          ],
        },
      ],
    },
  ]

  const nextPlan = () => {
    setCurrentPlan((prev) => (prev + 1) % planGroups.length)
  }

  const prevPlan = () => {
    setCurrentPlan((prev) => (prev - 1 + planGroups.length) % planGroups.length)
  }

  return (
    <section id="planos" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge className="bg-green-100 text-green-800 px-6 py-3 text-sm font-medium mb-6 border-0">
            <Star className="mr-2 h-4 w-4" />
            Planos Flexíveis
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Escolha o plano ideal para <span className="text-blue-600">sua empresa</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Todos os planos incluem setup gratuito, migração de dados e treinamento da equipe.
          </p>
        </div>

        {/* Desktop Grid Layout */}
        <div className="hidden md:grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {planGroups.map((group, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-3xl shadow-xl border-0 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:scale-105 ${
                index === 1 ? 'ring-4 ring-blue-500 ring-opacity-50 scale-105 shadow-2xl' : ''
              }`}
            >
              {/* Popular Badge */}
              {index === 1 && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
                  
                </div>
              )}

              {/* Header with gradient */}
              <div className={`bg-gradient-to-r ${group.color} p-8 text-white relative overflow-hidden`}>
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
                <div className="relative z-10 text-center">
                  <div className="mb-2 flex items-center justify-center gap-2">
                    <span className="text-white/90">{group.icon}</span>
                    <h3 className="text-2xl font-bold">{group.title}</h3>
                  </div>
                  <div className="text-white/80 text-sm">{group.employees}</div>

                  <Tabs defaultValue={`${group.title}-plano-1`} className="mt-6">
                    <TabsList className="bg-white/10">
                      {group.variants.map((v) => (
                        <TabsTrigger key={`${group.title}-${v.key}`} value={`${group.title}-${v.key}`} className="data-[state=active]:bg-white data-[state=active]:text-slate-900 text-white">
                          {v.name}
                        </TabsTrigger>
                      ))}
                    </TabsList>

                    {group.variants.map((v) => (
                      <TabsContent key={`${group.title}-${v.key}`} value={`${group.title}-${v.key}`}>
                        <div className="mt-4">
                          <p className="text-white/90 text-sm mb-3 font-medium text-center">{v.description}</p>
                          {v.originalPrice && (
                            <div className="text-white/70 line-through text-sm mb-1">De {v.originalPrice}</div>
                          )}
                          <div className="flex items-baseline justify-center gap-2">
                            <span className="text-4xl font-bold">{v.price}</span>
                            <span className="text-white/80 text-lg">{v.period}</span>
                          </div>
                          <div className="text-white/80 text-sm mt-2">{v.pricePerEmployee}</div>
                        </div>
                      </TabsContent>
                    ))}
                  </Tabs>
                </div>
              </div>

              {/* Body */}
              <div className="p-8">
                <Tabs defaultValue={`${group.title}-plano-1`}>
                  {group.variants.map((v) => (
                    <TabsContent key={`${group.title}-${v.key}`} value={`${group.title}-${v.key}`}>
                      <div className="space-y-4 mb-8">
                        {v.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center gap-3">
                            {feature.included ? (
                              <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                            ) : (
                              <X className="h-5 w-5 text-red-500 flex-shrink-0" />
                            )}
                            <span className={`text-sm ${feature.included ? 'text-slate-700' : 'text-slate-400 line-through'}`}>
                              {feature.text}
                            </span>
                          </div>
                        ))}
                      </div>
                      <Button
                        className={`w-full py-3 font-semibold rounded-xl transition-all duration-300 ${
                          index === 1
                            ? "bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105"
                            : "bg-slate-100 hover:bg-slate-200 text-slate-900"
                        }`}
                        asChild
                      >
                        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                          <MessageCircle className="mr-2 h-4 w-4" />
                          {index === 1 ? "Escolher Este Plano" : "Contratar Agora"}
                        </a>
                      </Button>
                    </TabsContent>
                  ))}
                </Tabs>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Carousel Layout */}
        <div className="md:hidden">
          <div className="relative max-w-sm mx-auto">
            {/* Navigation Arrows */}
            <button
              onClick={prevPlan}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-10 h-10 bg-white rounded-full shadow-lg border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors"
            >
              <ChevronLeft className="h-5 w-5 text-slate-600" />
            </button>
            
            <button
              onClick={nextPlan}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-10 h-10 bg-white rounded-full shadow-lg border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors"
            >
              <ChevronRight className="h-5 w-5 text-slate-600" />
            </button>

            {/* Current Plan Card with Tabs */}
            <div className="bg-white rounded-3xl shadow-lg border-2 p-6 mx-4 transition-all duration-300">
              <div className="text-center mb-6">
                <div className="inline-flex p-4 rounded-2xl mb-4 bg-slate-100">
                  <div className="text-slate-600">{planGroups[currentPlan].icon}</div>
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-2">{planGroups[currentPlan].title}</h3>
                <div className="text-sm text-slate-500 mb-4">{planGroups[currentPlan].employees}</div>

                <Tabs defaultValue={`${planGroups[currentPlan].title}-plano-1`}>
                  <TabsList>
                    {planGroups[currentPlan].variants.map((v) => (
                      <TabsTrigger key={`${planGroups[currentPlan].title}-${v.key}`} value={`${planGroups[currentPlan].title}-${v.key}`}>{v.name}</TabsTrigger>
                    ))}
                  </TabsList>

                  {planGroups[currentPlan].variants.map((v) => (
                    <TabsContent key={`${planGroups[currentPlan].title}-${v.key}`} value={`${planGroups[currentPlan].title}-${v.key}`}>
                      <div className="mt-4">
                        <p className="text-slate-700 text-sm mb-3 font-medium text-center">{v.description}</p>
                        {v.originalPrice && (
                          <div className="text-slate-400 line-through text-sm mb-1">De {v.originalPrice}</div>
                        )}
                        <span className="text-4xl font-bold text-slate-900">{v.price}</span>
                        <span className="text-slate-600">{v.period}</span>
                        <div className="text-slate-500 text-sm mt-2">{v.pricePerEmployee}</div>
                      </div>

                      <div className="space-y-3 my-6">
                        {v.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center gap-3">
                            {feature.included ? (
                              <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                            ) : (
                              <X className="h-4 w-4 text-red-500 flex-shrink-0" />
                            )}
                            <span className={`text-sm ${feature.included ? 'text-slate-700' : 'text-slate-400 line-through'}`}>
                              {feature.text}
                            </span>
                          </div>
                        ))}
                      </div>

                      <Button
                        className={`w-full py-3 font-semibold rounded-xl transition-all duration-300 ${
                          v.popular
                            ? "bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl"
                            : "bg-slate-100 hover:bg-slate-200 text-slate-900"
                        }`}
                        asChild
                      >
                        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                          <MessageCircle className="mr-2 h-4 w-4" />
                          Contratar Agora
                        </a>
                      </Button>
                    </TabsContent>
                  ))}
                </Tabs>
              </div>
            </div>

            {/* Plan Indicators */}
            <div className="flex justify-center gap-2 mt-6">
              {planGroups.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPlan(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentPlan ? "bg-blue-600" : "bg-slate-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-slate-600 mb-4">Não tem certeza qual plano escolher? Fale conosco!</p>
          <Button variant="outline" className="text-blue-600 border-blue-600 hover:bg-blue-50 bg-transparent" asChild>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-4 w-4" />
              Receber consultoria gratuita
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
