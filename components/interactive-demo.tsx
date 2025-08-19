"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, MapPin, Camera, CheckCircle, User, Calendar } from "lucide-react"
import Image from "next/image"

export function InteractiveDemo() {
  const [currentStep, setCurrentStep] = useState(0)
  const [isRecording, setIsRecording] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(40)

  const steps = [
    {
      title: "Abrir o App",
      description: "Funcionário abre o ADDtime no celular",
      action: "Toque para abrir",
    },
    {
      title: "Registrar Ponto",
      description: "Um toque para registrar entrada/saída",
      action: "Registrar agora",
    },
    {
      title: "Confirmação",
      description: "Sistema confirma com localização e horário",
      action: "Confirmar",
    },
  ]

  const handleStepClick = (stepIndex: number) => {
    setCurrentStep(stepIndex)
    if (stepIndex === 1) {
      setIsRecording(true)
      setTimeout(() => setIsRecording(false), 2000)
    }
  }

  useEffect(() => {
    if (currentStep !== 2) return
    setSecondsLeft(40)
    const interval = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0))
    }, 1000)
    return () => clearInterval(interval)
  }, [currentStep])

  return (
    <section id="demo" className="py-24 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge className="bg-orange-100 text-orange-800 px-6 py-3 text-sm font-medium mb-6 border-0">
            <Camera className="mr-2 h-4 w-4" />
            Demonstração Interativa
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Veja como é <span className="text-blue-600">simples</span> usar o ADDtime
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Experimente uma versão simplificada do nosso app e veja como seus funcionários vão adorar a facilidade.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Steps */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-slate-900 mb-8">Como funciona:</h3>
              {steps.map((step, index) => (
                <div
                  key={index}
                  className={`p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${
                    currentStep === index
                      ? "border-blue-500 bg-blue-50 shadow-lg"
                      : "border-slate-200 bg-white hover:border-blue-300"
                  }`}
                  onClick={() => handleStepClick(index)}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                        currentStep === index ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-slate-900">{step.title}</h4>
                      <p className="text-slate-600 text-sm">{step.description}</p>
                    </div>
                    {currentStep === index && (
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                        {step.action}
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive mockup */}
            <div className="relative">
              <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-sm mx-auto">
                <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 text-white relative overflow-hidden">
                  {isRecording && <div className="absolute inset-0 bg-green-500/20 animate-pulse"></div>}

                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold text-lg">ADDtime</h3>
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-3 h-3 rounded-full ${isRecording ? "bg-green-400 animate-pulse" : "bg-blue-300"}`}
                      ></div>
                      <span className="text-xs">{isRecording ? "Registrando..." : "Online"}</span>
                    </div>
                  </div>

                  {currentStep === 0 && (
                    <div className="text-center py-8">
                      <User className="h-16 w-16 mx-auto mb-4 opacity-80" />
                      <p className="text-blue-100">Toque para começar</p>
                    </div>
                  )}

                  {currentStep === 1 && (
                    <div className="space-y-4">
                      <div className="text-center">
                        <Clock className={`h-12 w-12 mx-auto mb-2 ${isRecording ? "animate-spin" : ""}`} />
                        <div className="text-2xl font-bold">14:30</div>
                        <div className="text-blue-200 text-sm">Quinta-feira, 15 Nov</div>
                      </div>
                      <Button
                        className={`w-full text-blue-600 font-bold py-3 ${
                          isRecording ? "bg-green-400 animate-pulse" : "bg-white hover:bg-gray-100"
                        }`}
                        disabled={isRecording}
                      >
                        {isRecording ? "Registrando..." : "Registrar Saída"}
                      </Button>
                    </div>
                  )}

                  {currentStep === 2 && (
                    <div className="relative">
                      <div className="absolute inset-0 bg-black/30 rounded-xl"></div>
                      <div className="relative z-10 flex items-center justify-center py-2">
                        <div className="bg-white rounded-[28px] w-full p-5 text-slate-900">
                          <h4 className="text-center text-lg font-semibold mb-4">Ponto registrado com sucesso!</h4>
                          <div className="flex items-center justify-center mb-4">
                            <div className="relative w-32 h-32">
                              <Image src="/rep-c-facial.png" alt="Confirmação" fill className="object-contain" />
                            </div>
                          </div>
                          <p className="text-slate-600 text-center italic text-sm leading-relaxed mb-4">
                            Em instantes consulte seu ponto e comprovante no espelho de pontos
                          </p>
                          <div className="space-y-3">
                            <Button className="w-full h-10 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold">
                              Visualizar recibo de ponto
                            </Button>
                            <button
                              className="w-full h-10 rounded-full bg-slate-100 text-blue-700 font-medium border border-slate-200"
                              onClick={() => setCurrentStep(0)}
                            >
                              Fechar ({Math.max(0, secondsLeft - 1)})
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 text-center">
                  <p className="text-slate-600 text-sm mb-4">
                    {currentStep === 0 && "Clique no primeiro passo para começar"}
                    {currentStep === 1 && "Registrando ponto automaticamente..."}
                    {currentStep === 2 && "Pronto! Simples assim."}
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentStep(0)}
                    className="text-blue-600 border-blue-600 hover:bg-blue-50"
                  >
                    Tentar novamente
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
