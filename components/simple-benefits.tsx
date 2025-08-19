import { Button } from "@/components/ui/button"

import { MessageCircle, Smartphone, FileText, Shield, Zap, CheckCircle } from 'lucide-react'

export function SimpleBenefits() {
  const whatsappUrl = "https://wa.me/5511999999999?text=Olá! Quero conhecer os benefícios do ADDtime!"

  const benefits = [
    {
      icon: <Smartphone className="h-12 w-12" />,
      title: "Registro Inteligente",
      description:
        "App móvel, cartão RFID, reconhecimento facial ou biometria digital. Seus funcionários escolhem a forma mais conveniente.",
      features: ["App móvel", "Cartão RFID", "Biometria", "Reconhecimento facial"],
    },
    {
      icon: <FileText className="h-12 w-12" />,
      title: "Relatórios Automáticos",
      description:
        "App móvel, cartão RFID, reconhecimento facial ou biometria digital. Seus funcionários escolhem a forma mais conveniente.",
      features: ["App móvel", "Cartão RFID", "Biometria", "Reconhecimento facial"],
    },
    {
      icon: <Shield className="h-12 w-12" />,
      title: "Controle Remoto",
      description: "Monitore presença, aprove horas extras e gerencie equipes remotamente através do dashboard web.",
      features: ["Dashboard web", "Notificações", "Aprovações", "Gestão remota"]
    },
    {
      icon: <Zap className="h-12 w-12" />,
      title: "Setup Rápido",
      description: "Instalação completa, treinamento da equipe e migração de dados em até 24 horas.",
      features: ["Implementação 24h", "Treinamento incluído", "Migração de dados", "Suporte completo"]
    }
  ]

  return (
    <section id="beneficios" className="py-16 md:py-24 bg-gradient-to-b from-white to-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10 md:mb-16">
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Sua empresa no controle, <span className="text-blue-600">em qualquer lugar</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Registro via app, relatórios automáticos e liberação de acesso.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-12 md:mb-16">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="bg-white rounded-3xl shadow-lg border border-slate-200 p-6 md:p-8 text-center hover:shadow-xl transition-all duration-300 transform md:hover:scale-105"
            >
              <div className="bg-blue-100 rounded-2xl p-4 w-fit mx-auto mb-6">
                <div className="text-blue-600">{benefit.icon}</div>
              </div>
              
              <h3 className="text-xl font-bold text-slate-900 mb-4">{benefit.title}</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">{benefit.description}</p>
              
              <div className="space-y-2">
                {benefit.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center gap-2 text-sm text-slate-700">
                    <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            asChild
          >
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-5 w-5" />
              Falar com consultor agora
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
