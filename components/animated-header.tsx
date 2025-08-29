"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { MessageCircle, Menu, X } from 'lucide-react'

export function AnimatedHeader() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const whatsappUrl = "https://wa.me/5511999999999?text=Olá! Quero conhecer o ADDtime!"

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      })
    }
    setIsMenuOpen(false)
  }

  const navItems = [
    { name: "Benefícios", id: "beneficios" },
    { name: "Demonstração", id: "demo" },
    { name: "Planos", id: "planos" },
    { name: "Sobre", id: "sobre" }
  ]

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-in-out ${
        isScrolled 
          ? "bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-lg py-4" 
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className={`flex items-center gap-4 transform transition-all duration-500 hover:scale-105 ${
            isScrolled ? "animate-fade-in" : ""
          }`}>
            <img 
                              src="/LogoAddtime.png" 
              alt="Add Time" 
              className={`h-10 transition-all duration-500 ${
                isScrolled ? "brightness-100" : "brightness-100" // Logo always normal color
              }`} 
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item, index) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.id)}
                className={`font-medium transition-all duration-500 hover:scale-105 relative group transform ${
                  isScrolled 
                    ? "text-slate-700 hover:text-blue-600" 
                    : "text-slate-800 hover:text-blue-600" // Text always dark
                }`}
                style={{ 
                  animationDelay: `${index * 100}ms`,
                  transform: isScrolled ? 'translateY(0)' : 'translateY(-2px)'
                }}
              >
                {item.name}
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${
                  isScrolled ? "bg-blue-600" : "bg-blue-600" // Underline always blue
                }`}></span>
              </button>
            ))}
          </nav>

          {/* CTA Buttons - Hidden on mobile */}
          <div className="hidden md:flex items-center gap-3">
            <Button 
              size="sm" 
              className={`px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-500 transform hover:scale-105 ${
                isScrolled 
                  ? "bg-blue-600 hover:bg-blue-700 text-white" 
                  : "bg-blue-600 hover:bg-blue-700 text-white" // Button always blue
              }`}
              asChild
            >
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-4 w-4" />
                Falar Agora
              </a>
            </Button>
          </div>

          {/* Mobile menu button */}
          <Button 
            variant="ghost" 
            size="sm" 
            className={`md:hidden transition-all duration-500 ${
              isScrolled 
                ? "text-slate-600 hover:text-blue-600 hover:bg-blue-50" 
                : "text-slate-800 hover:text-blue-600 hover:bg-blue-50" // Mobile icon always dark
            }`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 py-4 border-t border-slate-200 bg-white/95 backdrop-blur-md rounded-b-2xl animate-slide-down">
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.id)}
                  className="text-slate-600 hover:text-blue-600 font-medium transition-colors duration-300 px-4 py-2 hover:bg-blue-50 rounded-lg text-left"
                >
                  {item.name}
                </button>
              ))}
            </nav>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slide-down {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
        }
        
        .animate-slide-down {
          animation: slide-down 0.3s ease-out forwards;
        }
      `}</style>
    </header>
  )
}
