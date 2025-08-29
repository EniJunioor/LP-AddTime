import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, MessageCircle, Star, Users, Building, Crown, Sparkles, Zap } from 'lucide-react'

export function BeautifulPricing() {
  const whatsappUrl = "https://wa.me/5511999999999?text=Olá! Quero conhecer os planos do ADDtime!"

  const plans = [
    {
      name: "Essencial",
      icon: <Users className="h-8 w-8" />,
      description: "Ideal para pequenas empresas",
      price: "169,00",
      originalPrice: "199,00",
      period: "/mês",
      popular: false,
      color: "from-slate-600 to-slate-700",
      features: [
        "Público: até 10 funcionários (pequenas empresas)",
        "Limite de pontos de marcação (unidades/filiais): sob consulta",
        "Equipamento incluso: Relógio EVO 40 (facial) ou Biométrico Blue",
        "Identificação: facial, biometria ou cartão",
        "Software Time Pro completo",
        "Funcionalidades: controle de ponto online, relatórios automáticos, integração com folha",
        "Suporte remoto do software",
        "Garantia estendida (12 meses)",
        "Treinamento de utilização",
        "Implantação e configuração inclusas",
        "Recursos adicionais: backups automáticos",
      ],
      highlight: "Mais econômico",
      highlightColor: "bg-slate-100 text-slate-700",
    },
    {
      name: "Profissional",
      icon: <Building className="h-8 w-8" />,
      description: "Para empresas em crescimento (médias empresas)",
      price: "199,00",
      originalPrice: "229,00",
      period: "/mês",
      popular: true,
      color: "from-blue-500 to-blue-700",
      features: [
        "Público: até 30 funcionários (médias empresas)",
        "Limite de pontos de marcação (unidades/filiais): sob consulta",
        "Equipamento incluso: Relógio EVO 40 (facial) ou Biométrico Blue",
        "Identificação: facial, biometria ou cartão",
        "Software Time Pro completo",
        "Funcionalidades: controle de ponto online, relatórios automáticos, integração com folha",
        "Suporte remoto do software (prioritário)",
        "Garantia estendida (12 meses)",
        "Treinamento de utilização",
        "Implantação e configuração inclusas",
        "Recursos adicionais: backups automáticos",
        "Diferencial: melhor custo-benefício",
      ],
      highlight: "Mais popular",
      highlightColor: "bg-blue-100 text-blue-700",
    },
    {
      name: "Corporativo",
      icon: <Crown className="h-8 w-8" />,
      description: "Para operações mais estruturadas",
      price: "269,00",
      originalPrice: "299,00",
      period: "/mês",
      popular: false,
      color: "from-purple-600 to-purple-700",
      features: [
        "Público: até 50 funcionários",
        "Limite de pontos de marcação (unidades/filiais): sob consulta",
        "Equipamento incluso: Relógio EVO 40 (facial) ou Biométrico Blue",
        "Identificação: facial, biometria ou cartão",
        "Software Time Pro completo",
        "Funcionalidades: controle de ponto online, relatórios automáticos, integração com folha",
        "Suporte remoto do software (dedicado)",
        "Garantia estendida (12 meses)",
        "Treinamento de utilização",
        "Implantação e configuração inclusas",
        "Recursos adicionais: backups automáticos",
        "Diferencial: recursos avançados para equipes maiores",
      ],
      highlight: "Solução completa",
      highlightColor: "bg-purple-100 text-purple-700",
    },
  ]

  return (
    <section id="planos" className="py-8 md:py-12 bg-gradient-to-b from-white via-slate-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 md:px-6 py-2 md:py-3 text-xs md:text-sm font-medium mb-4 md:mb-6 border-0 rounded-full">
            <Sparkles className="mr-2 h-3 w-3 md:h-4 md:w-4" />
            Planos Flexíveis
          </Badge>
          <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-slate-900 mb-4 md:mb-6">
            Planos de Assinatura ADD Time <span className="text-blue-600">(24 meses)</span>
          </h2>
          <p className="text-base md:text-xl text-slate-600 max-w-3xl mx-auto">
            Todos os planos incluem setup gratuito, implantação e configuração, suporte remoto e treinamento da equipe.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative group`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
                  <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 md:px-4 py-1 md:py-1.5 border-0 rounded-full shadow text-xs">
                    <Star className="mr-1 h-3 w-3 md:h-3.5 md:w-3.5" />
                    Mais Popular
                  </Badge>
                </div>
              )}

              <div className="bg-white rounded-xl md:rounded-2xl shadow-lg border border-slate-200 overflow-hidden transition-all duration-300 hover:shadow-xl">
                {/* Header with gradient */}
                <div className={`bg-gradient-to-r ${plan.color} p-4 md:p-6 text-white relative overflow-hidden`}>
                  <div className="absolute top-0 right-0 w-24 md:w-32 h-24 md:h-32 bg-white/10 rounded-full -mr-12 md:-mr-16 -mt-12 md:-mt-16"></div>
                  <div className="absolute bottom-0 left-0 w-20 md:w-24 h-20 md:h-24 bg-white/10 rounded-full -ml-10 md:-ml-12 -mb-10 md:-mb-12"></div>
                  
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 md:gap-4 mb-3 md:mb-4">
                      <div className="bg-white/20 rounded-lg md:rounded-xl p-2 md:p-2.5">
                        {plan.icon}
                      </div>
                      <div>
                        <h3 className="text-lg md:text-xl font-bold">{plan.name}</h3>
                        <p className="text-white/80 text-xs md:text-sm">{plan.description}</p>
                      </div>
                    </div>

                    <div className="text-center py-2 md:py-3">
                      {"originalPrice" in plan && plan.originalPrice ? (
                        <div className="text-white/70 line-through text-xs">De R$ {plan.originalPrice}</div>
                      ) : null}
                      <div className="flex items-baseline justify-center gap-1 md:gap-1.5 mt-1">
                        <span className="text-xs text-white/80">R$</span>
                        <span className="text-2xl md:text-3xl font-bold">{plan.price}</span>
                        <span className="text-white/80 text-xs md:text-sm">{plan.period}</span>
                      </div>
                    </div>

                    <Badge className={`${plan.highlightColor} px-2 md:px-3 py-1 md:py-1.5 text-xs border-0 rounded-full w-full justify-center`}>
                      {plan.highlight}
                    </Badge>
                  </div>
                </div>

                {/* Features (compact + details) */}
                <div className="p-4 md:p-6">
                  {(() => {
                    const preferredOrder = [
                      "Público:",
                      "Equipamento incluso",
                      "Funcionalidades",
                      "Suporte",
                    ]
                    const keyFeatures = preferredOrder
                      .map(label => plan.features.find((f: string) => f.includes(label)))
                      .filter(Boolean) as string[]
                    const moreFeatures = plan.features.filter((f: string) => !keyFeatures.includes(f))
                    return (
                      <>
                        <div className="space-y-2 md:space-y-3 mb-3">
                          {keyFeatures.map((feature, featureIndex) => (
                            <div key={featureIndex} className="flex items-start gap-2 md:gap-3">
                              <CheckCircle className="h-3 w-3 md:h-4 md:w-4 text-green-500 flex-shrink-0 mt-0.5" />
                              <span className="text-slate-700 leading-relaxed text-xs md:text-sm">{feature}</span>
                            </div>
                          ))}
                        </div>
                        {moreFeatures.length > 0 && (
                          <details className="group">
                            <summary className="cursor-pointer select-none text-xs md:text-sm text-blue-700 hover:text-blue-800 flex items-center gap-2">
                              <span>Ver detalhes</span>
                            </summary>
                            <div className="mt-3 space-y-2 md:space-y-2.5">
                              {moreFeatures.map((feature, featureIndex) => (
                                <div key={featureIndex} className="flex items-start gap-2 md:gap-3">
                                  <CheckCircle className="h-3 w-3 md:h-4 md:w-4 text-slate-300 flex-shrink-0 mt-0.5" />
                                  <span className="text-slate-600 leading-relaxed text-xs md:text-sm">{feature}</span>
                                </div>
                              ))}
                            </div>
                          </details>
                        )}
                      </>
                    )
                  })()}

                  <Button
                    className={`w-full py-2.5 md:py-3 font-semibold rounded-lg md:rounded-xl transition-all duration-300 text-sm md:text-base ${
                      plan.popular
                        ? "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow"
                        : "bg-slate-100 hover:bg-slate-200 text-slate-900"
                    }`}
                    asChild
                  >
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="mr-2 h-3.5 w-3.5 md:h-4 md:w-4" />
                      Contratar Agora
                      {plan.popular && <Zap className="ml-2 h-3 w-3 md:h-3.5 md:w-3.5" />}
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 md:mt-16">
          <details className="max-w-4xl mx-auto text-left bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl p-4 md:p-6 mb-6 md:mb-8">
            <summary className="cursor-pointer select-none text-base md:text-lg font-semibold text-slate-900">Termos e Condições</summary>
            <div className="mt-3">
              <ul className="list-disc pl-5 space-y-1.5 md:space-y-2 text-slate-700 text-sm md:text-base">
                <li>Assinatura com fidelidade de 24 meses</li>
                <li>Devolução do relógio em caso de cancelamento: Sim, com cobrança proporcional do valor residual do contrato</li>
                <li>Política de manutenção e substituição: Atendimento Balcão (o cliente envia o equipamento; os técnicos arrumam e enviam de volta)</li>
                <li>Prazos de instalação e ativação: até 15 dias</li>
                <li>Forma de cobrança: mensal (boleto, cartão ou PIX)</li>
              </ul>
            </div>
          </details>
          <p className="text-slate-600 mb-4 md:mb-6 text-sm md:text-base">Não tem certeza qual plano escolher? Fale conosco!</p>
          <Button 
            variant="outline" 
            size="lg"
            className="text-blue-600 border-2 border-blue-600 hover:bg-blue-50 bg-transparent px-6 md:px-8 py-3 md:py-4 rounded-full font-semibold text-sm md:text-base" 
            asChild
          >
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-4 w-4 md:h-5 md:w-5" />
              Receber consultoria gratuita
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
