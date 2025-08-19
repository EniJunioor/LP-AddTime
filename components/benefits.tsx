"use client";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Smartphone,
  FileText,
  Shield,
  Zap,
  MessageCircle,
  Users,
  BarChart,
} from "lucide-react";

export function Benefits() {
  const whatsappUrl =
    "https://wa.me/5511999999999?text=Olá! Quero falar com um consultor e ativar o ADDtime ainda hoje!";

  const benefits = [
    {
      id: "registro",
      icon: <Smartphone className="h-8 w-8" />,
      title: "Registro Inteligente",
      description: "Múltiplas formas de registro",
      details:
        "App móvel, cartão RFID, reconhecimento facial ou biometria digital. Seus funcionários escolhem a forma mais conveniente.",
      beforeAfter: {
        before: "Cartão de papel, planilhas manuais, controle por aproximação",
        after: "Registro digital instantâneo com localização e foto automática",
      },
      case: "A Empresa ABC reduziu 80% do tempo gasto com controle de ponto",
    },
    {
      id: "relatorios",
      icon: <FileText className="h-8 w-8" />,
      title: "Relatórios Automáticos",
      description: "Prontos para o contador",
      details:
        "Relatórios completos gerados automaticamente, com horas extras, faltas, atrasos e banco de horas calculados.",
      beforeAfter: {
        before: "Cálculos manuais, planilhas complexas, erros frequentes",
        after:
          "Relatórios automáticos com precisão de 99.9% e exportação direta",
      },
      case: "Contabilidade XYZ economiza 15 horas por mês com nossos relatórios",
    },
    {
      id: "controle",
      icon: <Shield className="h-8 w-8" />,
      title: "Controle Remoto",
      description: "Gestão de qualquer lugar",
      details:
        "Monitore presença, aprove horas extras e gerencie equipes remotamente através do dashboard web.",
      beforeAfter: {
        before: "Presença física obrigatória, controle limitado",
        after: "Gestão 100% remota com notificações em tempo real",
      },
      case: "Gestor da Empresa DEF gerencia 3 filiais simultaneamente",
    },
    {
      id: "instalacao",
      icon: <Zap className="h-8 w-8" />,
      title: "Setup Rápido",
      description: "Funcionando em 24h",
      details:
        "Instalação completa, treinamento da equipe e migração de dados em até 24 horas.",
      beforeAfter: {
        before: "Semanas de implementação, treinamentos longos",
        after: "Sistema funcionando no mesmo dia com suporte completo",
      },
      case: "Startup GHI estava operacional em 8 horas após a contratação",
    },
  ];

  return (
    <section
      id="beneficios"
      className="py-24 bg-gradient-to-b from-white to-slate-50"
    >
      <div className="container mx-auto px-4">
        {/* Decorative elements */}
        <div className="absolute top-0 left-1/4 w-32 h-32 bg-orange-100 rounded-full blur-3xl opacity-50 -z-10"></div>
        <div className="absolute bottom-0 right-1/4 w-40 h-40 bg-blue-100 rounded-full blur-3xl opacity-50 -z-10"></div>

        <div className="text-center mb-16">
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Sua empresa no controle,{" "}
            <span className="text-blue-600">em qualquer lugar</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Registro via app, relatórios automáticos e liberação de acesso.
          </p>
        </div>

        <Tabs defaultValue="registro" className="max-w-6xl mx-auto">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 mb-12 bg-slate-100 p-2 rounded-2xl">
            {benefits.map((benefit) => (
              <TabsTrigger
                key={benefit.id}
                value={benefit.id}
                className="flex flex-col items-center gap-2 p-4 rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-sm"
              >
                <div className="text-blue-600">{benefit.icon}</div>
                <div className="text-center">
                  <div className="font-semibold text-sm">{benefit.title}</div>
                  <div className="text-xs text-slate-500">
                    {benefit.description}
                  </div>
                </div>
              </TabsTrigger>
            ))}
          </TabsList>

          {benefits.map((benefit) => (
            <TabsContent key={benefit.id} value={benefit.id} className="mt-8">
              <div className="grid lg:grid-cols-2 gap-12 items-start">
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 rounded-full p-3">
                      <div className="text-blue-600">{benefit.icon}</div>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900">
                        {benefit.title}
                      </h3>
                      <p className="text-slate-600">{benefit.description}</p>
                    </div>
                  </div>

                  <p className="text-lg text-slate-700 leading-relaxed">
                    {benefit.details}
                  </p>

                  <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                    <div className="flex items-start gap-3">
                      <Users className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="font-semibold text-green-800 text-sm">
                          Case de Sucesso
                        </div>
                        <div className="text-green-700 text-sm">
                          {benefit.case}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
                    <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                      <BarChart className="h-5 w-5 text-blue-600" />
                    </h4>
                  </div>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <div className="text-center mt-16">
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
  );
}
