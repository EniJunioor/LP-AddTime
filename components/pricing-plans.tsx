import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, MessageCircle, Star, Users, Building, Zap } from "lucide-react"

export function PricingPlans() {
  const whatsappUrl = "https://wa.me/5511999999999?text=Olá! Quero conhecer os planos do ADDtime!"

  const plans = [
    {
      name: "Starter",
      icon: <Users className="h-8 w-8" />,
      description: "Ideal para pequenas empresas",
      employees: "Até 15 funcionários",
      price: "R$ 89",
      period: "/mês",
      popular: false,
      features: [
        "Registro por app móvel",
        "Relatórios básicos",
        "Suporte por email",
        "Dashboard web",
        "Backup automático",
      ],
    },
    {
      name: "Professional",
      icon: <Building className="h-8 w-8" />,
      description: "Para empresas em crescimento",
      employees: "Até 50 funcionários",
      price: "R$ 189",
      period: "/mês",
      popular: true,
      features: [
        "Tudo do plano Starter",
        "Reconhecimento facial",
        "Relatórios avançados",
        "Suporte prioritário",
        "Integração com folha",
        "Controle de acesso",
        "API disponível",
      ],
    },
    {
      name: "Enterprise",
      icon: <Zap className="h-8 w-8" />,
      description: "Para grandes operações",
      employees: "Funcionários ilimitados",
      price: "Sob consulta",
      period: "",
      popular: false,
      features: [
        "Tudo do plano Professional",
        "Múltiplas filiais",
        "Relatórios personalizados",
        "Suporte 24/7",
        "Gerente de conta dedicado",
        "Treinamento presencial",
        "SLA garantido",
      ],
    },
  ]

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

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-3xl shadow-lg border-2 p-8 transition-all duration-300 hover:shadow-xl ${
                plan.popular ? "border-blue-500 transform scale-105" : "border-slate-200 hover:border-blue-300"
              }`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-6 py-2 border-0">
                  <Star className="mr-1 h-4 w-4" />
                  Mais Popular
                </Badge>
              )}

              <div className="text-center mb-8">
                <div className={`inline-flex p-4 rounded-2xl mb-4 ${plan.popular ? "bg-blue-100" : "bg-slate-100"}`}>
                  <div className={plan.popular ? "text-blue-600" : "text-slate-600"}>{plan.icon}</div>
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                <p className="text-slate-600 mb-4">{plan.description}</p>
                <div className="text-sm text-slate-500 mb-6">{plan.employees}</div>

                <div className="mb-6">
                  <span className="text-4xl font-bold text-slate-900">{plan.price}</span>
                  <span className="text-slate-600">{plan.period}</span>
                </div>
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
      </div>
    </section>
  )
}
