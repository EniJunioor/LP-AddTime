"use client"

import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function WhatsAppButton() {
  const whatsappUrl = "https://wa.me/5511999999999?text=Olá! Quero conhecer o ADDtime!"

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="relative">
        {/* Pulse animation (hide on mobile to reduzir distração) */}
        <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-75 hidden md:block"></div>

        <Button
          size="lg"
          className="relative bg-green-500 hover:bg-green-600 text-white rounded-full w-16 h-16 p-0 shadow-lg hover:shadow-xl transition-all duration-300"
          asChild
        >
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp">
            <MessageCircle className="h-8 w-8" />
          </a>
        </Button>

        {/* Tooltip */}
        <div className="absolute bottom-full right-0 mb-2 px-3 py-1 bg-slate-900 text-white text-sm rounded-lg opacity-0 hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
          Fale conosco no WhatsApp
          <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-slate-900"></div>
        </div>
      </div>
    </div>
  )
}
