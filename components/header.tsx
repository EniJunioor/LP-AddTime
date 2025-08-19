"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { MessageCircle, Menu, X, Phone } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const whatsappUrl = "https://wa.me/5511999999999?text=Olá! Quero conhecer o ADDtime!"

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <img src="/LogoAddtime.png" alt="ADtime" className="h-8" />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#beneficios" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">
              Benefícios
            </a>
            <a href="#demo" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">
              Demonstração
            </a>
            <a href="#planos" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">
              Planos
            </a>
            <a href="#sobre" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">
              Sobre
            </a>
          </nav>

          {/* CTA Buttons */}
          <div className="flex items-center gap-3">
            <a
              href="tel:+5516999999999"
              className="hidden sm:flex items-center gap-2 text-slate-600 hover:text-blue-600 transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span className="text-sm font-medium">(16) 99999-9999</span>
            </a>

            <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg" asChild>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-4 w-4" />
                <span className="hidden sm:inline">Falar Agora</span>
                <span className="sm:hidden">WhatsApp</span>
              </a>
            </Button>

            {/* Mobile menu button */}
            <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-200">
            <nav className="flex flex-col gap-4">
              <a href="#beneficios" className="text-slate-600 hover:text-blue-600 font-medium">
                Benefícios
              </a>
              <a href="#demo" className="text-slate-600 hover:text-blue-600 font-medium">
                Demonstração
              </a>
              <a href="#planos" className="text-slate-600 hover:text-blue-600 font-medium">
                Planos
              </a>
              <a href="#sobre" className="text-slate-600 hover:text-blue-600 font-medium">
                Sobre
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
