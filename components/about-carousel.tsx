"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Award, ChevronLeft, ChevronRight, MapPin } from 'lucide-react'

export function AboutCarousel() {
  const [currentImage, setCurrentImage] = useState(0)
  const whatsappUrl = "https://wa.me/5511999999999?text=Olá! Quero conhecer mais sobre o ADDtime!"

  const images = [
    {
      src: "/placeholder.svg?height=400&width=600&text=Escritório+ADDtime",
      alt: "Escritório da ADDtime",
      caption: "Nossa sede em Franca-SP"
    },
    {
      src: "/placeholder.svg?height=400&width=600&text=Equipe+Técnica",
      alt: "Equipe técnica",
      caption: "Equipe especializada em tecnologia"
    },
    {
      src: "/placeholder.svg?height=400&width=600&text=Suporte+24h",
      alt: "Central de suporte",
      caption: "Central de suporte e atendimento"
    },
    {
      src: "/placeholder.svg?height=400&width=600&text=Desenvolvimento",
      alt: "Área de desenvolvimento",
      caption: "Desenvolvimento e inovação"
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length)
  }

  return (
    <section id="sobre" className="py-24 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-800/50 to-blue-600/50"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Content */}
            <div className="space-y-8">
              <div>
                <Badge className="bg-white/20 text-white px-6 py-3 text-sm font-medium mb-6 border-0 rounded-full">
                  <Award className="mr-2 h-4 w-4" />
                  5 Anos de Experiência
                </Badge>

                <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Sobre Nós
                </h2>

                <p className="text-xl text-blue-100 mb-6 leading-relaxed">
                  Mais de 5 anos conectando empresas à nova era do controle de ponto digital!
                </p>

                <div className="text-blue-100 leading-relaxed space-y-4">
                  <p>
                    A ADDtime começou como uma solução inovadora da ID Store para empresas que buscavam 
                    agilidade e simplicidade no controle de ponto. Ao longo dos anos, nos consolidamos 
                    como referência na distribuição de tecnologia para gestão de pessoas.
                  </p>
                  
                  <p>
                    Atendemos mercados, empresas e organizações de todos os tamanhos com foco em 
                    qualidade, tecnologia ágil e preços competitivos.
                  </p>

                  <p>
                    Nossa missão é oferecer soluções que transformam negócios, garantindo produtos 
                    e parcerias de confiança para crescer juntos.
                  </p>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-2">500+</div>
                  <div className="text-blue-200 text-sm">Empresas Atendidas</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-2">24h</div>
                  <div className="text-blue-200 text-sm">Implementação</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-2">5</div>
                  <div className="text-blue-200 text-sm">Anos no Mercado</div>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3 text-blue-100">
                <MapPin className="h-5 w-5" />
                <span>Franca-SP • Tecnologia 100% brasileira</span>
              </div>

              <Button
                size="lg"
                className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                asChild
              >
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Transforme seu Negócio
                </a>
              </Button>
            </div>

            {/* Image Carousel */}
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-6">
                <div className="relative overflow-hidden rounded-2xl">
                  <div 
                    className="flex transition-transform duration-500 ease-in-out"
                    style={{ transform: `translateX(-${currentImage * 100}%)` }}
                  >
                    {images.map((image, index) => (
                      <div key={index} className="w-full flex-shrink-0">
                        <img
                          src={image.src || "/placeholder.svg"}
                          alt={image.alt}
                          className="w-full h-80 object-cover rounded-xl"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Navigation buttons */}
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white rounded-full w-10 h-10 flex items-center justify-center transition-all duration-300"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white rounded-full w-10 h-10 flex items-center justify-center transition-all duration-300"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>

                {/* Caption */}
                <div className="text-center mt-4">
                  <p className="text-white font-medium">{images[currentImage].caption}</p>
                </div>

                {/* Dots indicator */}
                <div className="flex justify-center gap-2 mt-4">
                  {images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImage(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === currentImage ? "bg-white" : "bg-white/40"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
