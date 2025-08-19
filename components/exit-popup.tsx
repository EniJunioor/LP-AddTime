"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { X, Download, MessageCircle } from "lucide-react"

export function ExitPopup() {
  const [isVisible, setIsVisible] = useState(false)
  const [hasShown, setHasShown] = useState(false)

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShown) {
        setIsVisible(true)
        setHasShown(true)
      }
    }

    document.addEventListener("mouseleave", handleMouseLeave)
    return () => document.removeEventListener("mouseleave", handleMouseLeave)
  }, [hasShown])

  const handleClose = () => {
    setIsVisible(false)
  }

  const handleDownload = () => {
    // Simulate download
    setIsVisible(false)
  }

  if (!isVisible) return null

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative animate-in fade-in zoom-in duration-300">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleClose}
          className="absolute top-4 right-4 rounded-full w-8 h-8 p-0"
        >
          <X className="h-4 w-4" />
        </Button>

        <div className="text-center">
          <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
            <Download className="h-8 w-8 text-blue-600" />
          </div>

          <h3 className="text-2xl font-bold text-slate-900 mb-4">Espere! Não vá embora ainda</h3>

          <p className="text-slate-600 mb-6">
            Baixe nosso guia gratuito &ldquo;Como Modernizar o Controle de Ponto da Sua Empresa&rdquo; e descubra as melhores
            práticas do mercado.
          </p>

          <div className="space-y-3">
            <Button onClick={handleDownload} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3">
              <Download className="mr-2 h-4 w-4" />
              Baixar Guia Gratuito
            </Button>

            <Button variant="outline" className="w-full bg-transparent" asChild>
              <a
                href="https://wa.me/5511999999999?text=Olá! Vi o popup e quero falar sobre o ADDtime"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                Ou fale conosco agora
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
