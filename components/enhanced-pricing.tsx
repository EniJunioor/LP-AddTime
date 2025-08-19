import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, MessageCircle, Star, Users, Building, Zap, Crown, Gift } from "lucide-react"

export function EnhancedPricing() {
  const whatsappUrl = "https://wa.me/5511999999999?text=Olá! Quero conhecer os planos do ADDtime!"

  const plans = [
    {
      name: "Starter",
      icon: <Users className="h-8 w-8" />,
      description: "Ideal para pequenas empresas",
      employees: "Até 15 funcionários",
      price: "R$ 89",
      originalPrice: "R$ 129",
      period: "/mês",
      popular: false,
      discount: "31% OFF",
      features: [
        "Registro por app móvel",
        "Relatórios básicos",
        "Suporte por email",
        "Dashboard web",
        "Backup automático",
      ],
      highlight: "Mais econômico",
    },
    {
      name: "Professional",
      icon: <Building className="h-8 w-8" />,
      description: "Para empresas em crescimento",
      employees: "Até 50 funcionários",
      price: "R$ 189",
      originalPrice: "R$ 249",
      period: "/mês",
      popular: true,
      discount: "24% OFF",
      features: [
        "Tudo do plano Starter",
        "Reconhecimento facial",
        "Relatórios avançados",
        "Suporte prioritário",
        "Integração com folha",
        "Controle de acesso",
        "API disponível",
      ],
      highlight: "Melhor custo-benefício",
    },
    {
      name: "Enterprise",
      icon: <Crown className="h-8 w-8" />,
      description: "Para grandes operações",
      employees: "Funcionários ilimitados",
      price: "Sob consulta",
      originalPrice: "",
      period: "",
      popular: false,
      discount: "",
      features: [
        "Tudo do plano Professional",
        "Múltiplas filiais",
        "Relatórios personalizados",
        "Suporte 24/7",
        "Gerente de conta dedicado",
        "Treinamento presencial",
        "SLA garantido",
      ],
      highlight: "Solução completa",
    },
  ]

  return (
    <section id="planos" className="py-24 bg-gradient-to-b from-white to-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge className="bg-green-100 text-green-800 px-6 py-3 text-sm font-medium mb-6 border-0 animate-pulse">
            <Gift className="mr-2 h-4 w-4" />
            Oferta Especial - Desconto até 31%
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Escolha o plano ideal para <span className="text-blue-600">sua empresa</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
            Todos os planos incluem setup gratuito, migração de dados e treinamento da equipe.
          </p>

          {/* Urgency indicator */}
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 max-w-md mx-auto">
            <div className="flex items-center justify-center gap-2 text-orange-800">
              <Zap className="h-4 w-4" />
              <span className="text-sm font-medium">Promoção válida por tempo limitado</span>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-3xl shadow-lg border-2 p-8 transition-all duration-300 hover:shadow-xl transform hover:scale-105 ${
                plan.popular ? "border-blue-500 scale-105" : "border-slate-200 hover:border-blue-300"
              }`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-6 py-2 border-0 animate-bounce">
                  <Star className="mr-1 h-4 w-4" />
                  Mais Popular
                </Badge>
              )}

              {plan.discount && (
                <Badge className="absolute -top-3 right-4 bg-orange-500 text-white px-3 py-1 border-0 text-xs">
                  {plan.discount}
                </Badge>
              )}

              <div className="text-center mb-8">
                <div className={`inline-flex p-4 rounded-2xl mb-4 ${plan.popular ? "bg-blue-100" : "bg-slate-100"}`}>
                  <div className={plan.popular ? "text-blue-600" : "text-slate-600"}>{plan.icon}</div>
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                <p className="text-slate-600 mb-4">{plan.description}</p>
                <div className="text-sm text-slate-500 mb-6">{plan.employees}</div>

                <div className="mb-4">
                  {plan.originalPrice && (
                    <div className="text-sm text-slate-400 line-through mb-1">{plan.originalPrice}</div>
                  )}
                  <div className="mb-2">
                    <span className="text-4xl font-bold text-slate-900">{plan.price}</span>
                    <span className="text-slate-600">{plan.period}</span>
                  </div>
                </div>

                <Badge className="bg-green-100 text-green-800 px-3 py-1 text-xs border-0 mb-6">{plan.highlight}</Badge>
              </div>

              <div className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-slate-700">{feature}</span>
                  </div>
                ))}
              </div>

              <Button
                className={`w-full py-3 font-semibold rounded-xl transition-all duration-300 ${
                  plan.popular
                    ? "bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-900 hover:shadow-md"
                }`}
                asChild
              >
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  {plan.name === "Enterprise" ? "Solicitar Proposta" : "Contratar Agora"}
                </a>
              </Button>
            </div>
          ))}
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

        {/* Money back guarantee */}
        <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mt-12 max-w-2xl mx-auto text-center">
          <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-3" />
          <h3 className="font-bold text-green-800 mb-2">Garantia de 30 dias</h3>
          <p className="text-green-700 text-sm">
            Se não ficar satisfeito com o ADDtime, devolvemos 100% do seu dinheiro. Sem perguntas, sem burocracia.
          </p>
        </div>
      </div>
    </section>
  )
}
