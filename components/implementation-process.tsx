import { Badge } from "@/components/ui/badge"
import { CheckCircle, MessageCircle, Users, Settings, Rocket, HeadphonesIcon } from "lucide-react"

export function ImplementationProcess() {
  const steps = [
    {
      icon: <MessageCircle className="h-8 w-8" />,
      title: "Contato Inicial",
      description: "Conversa para entender suas necessidades",
      duration: "30 minutos",
      details: ["Análise do seu negócio", "Definição de requisitos", "Proposta personalizada"],
    },
    {
      icon: <Settings className="h-8 w-8" />,
      title: "Configuração",
      description: "Setup do sistema e migração de dados",
      duration: "2-4 horas",
      details: ["Configuração inicial", "Importação de funcionários", "Personalização do sistema"],
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Treinamento",
      description: "Capacitação da sua equipe",
      duration: "1-2 horas",
      details: ["Treinamento dos gestores", "Orientação aos funcionários", "Material de apoio"],
    },
    {
      icon: <Rocket className="h-8 w-8" />,
      title: "Go Live",
      description: "Sistema funcionando na sua empresa",
      duration: "Imediato",
      details: ["Ativação completa", "Monitoramento inicial", "Ajustes finais"],
    },
    {
      icon: <HeadphonesIcon className="h-8 w-8" />,
      title: "Suporte Contínuo",
      description: "Acompanhamento e suporte técnico",
      duration: "Sempre",
      details: ["Suporte técnico", "Atualizações automáticas", "Melhorias contínuas"],
    },
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge className="bg-green-100 text-green-800 px-6 py-3 text-sm font-medium mb-6 border-0">
            <Rocket className="mr-2 h-4 w-4" />
            Processo Simples
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Como implementamos o ADDtime na <span className="text-blue-600">sua empresa</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Um processo estruturado e rápido para você começar a usar o ADDtime sem complicações.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-16 bottom-16 w-0.5 bg-blue-200 hidden md:block"></div>

            <div className="space-y-12">
              {steps.map((step, index) => (
                <div key={index} className="relative flex items-start gap-8">
                  {/* Step number and icon */}
                  <div className="flex-shrink-0 relative">
                    <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg">
                      {step.icon}
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-white border-2 border-blue-600 rounded-full flex items-center justify-center text-xs font-bold text-blue-600">
                      {index + 1}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 bg-white rounded-2xl shadow-lg p-8 border border-slate-200">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <h3 className="text-2xl font-bold text-slate-900 mb-2 md:mb-0">{step.title}</h3>
                      <Badge className="bg-blue-100 text-blue-800 px-3 py-1 text-sm w-fit border-0">
                        {step.duration}
                      </Badge>
                    </div>

                    <p className="text-lg text-slate-600 mb-6">{step.description}</p>

                    <div className="grid md:grid-cols-3 gap-4">
                      {step.details.map((detail, detailIndex) => (
                        <div key={detailIndex} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                          <span className="text-sm text-slate-700">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center mt-16">
          <div className="bg-blue-50 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Garantia de Implementação</h3>
            <p className="text-slate-600 mb-6">
              Se não conseguirmos implementar o ADDtime na sua empresa em até 24 horas úteis, o primeiro mês é gratuito.
            </p>
            <div className="flex items-center justify-center gap-2 text-green-600 font-semibold">
              <CheckCircle className="h-5 w-5" />
              <span>100% de taxa de sucesso em 2024</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
