"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import { Zap } from 'lucide-react'
import { motion } from "framer-motion"

export function SimpleBenefits() {
  const whatsappUrl = "https://wa.me/5511999999999?text=Olá! Quero conhecer os benefícios do Add Time!"

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.9
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6
      }
    }
  }

  return (
    <section id="beneficios" className="py-16 md:py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-center">
            
            {/* Left Side - EVO Device */}
            <motion.div 
              className="order-2 lg:order-1 flex justify-center lg:justify-start"
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="relative">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
                  whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                  transition={{ duration: 0.8 }}
                  whileHover={{ 
                    scale: 1.02,
                    rotateY: -5,
                    transition: { duration: 0.3 }
                  }}
                >
                  <Image 
                    src="/evo50.png" 
                    alt="Relógio EVO 50 - Sistema de controle de ponto" 
                    width={350} 
                    height={450}
                    className="w-auto h-auto max-w-full"
                    priority
                  />
                </motion.div>
              </div>
            </motion.div>

            {/* Right Side - Main Content */}
            <motion.div 
              className="order-1 lg:order-2 text-center lg:text-left"
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="space-y-8">
                <motion.h2 
                  className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight"
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  SUA EMPRESA NO{" "}
                  <span className="text-blue-600">CONTROLE</span>
                  <br />
                  <span className="text-blue-600">EM QUALQUER LUGAR!</span>
                </motion.h2>
                
                <motion.p 
                  className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  Registro via app, relatórios automáticos e liberação de acesso em tempo real.
                </motion.p>

                {/* Benefits List */}
                <motion.div 
                  className="space-y-3 pt-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-2.5 h-2.5 bg-blue-600 rounded-full"></div>
                    <span className="text-base text-slate-700">Registro por app, cartão, facial ou biometria</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2.5 h-2.5 bg-blue-600 rounded-full"></div>
                    <span className="text-base text-slate-700">Relatórios prontos para envio ao contador</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2.5 h-2.5 bg-blue-600 rounded-full"></div>
                    <span className="text-base text-slate-700">Controle remoto de acessos</span>
                  </div>
                </motion.div>

                <motion.div 
                  className="pt-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                >
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-12 py-6 text-xl font-bold rounded-2xl shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-110 border-0"
                    asChild
                  >
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                      <Zap className="mr-3 h-6 w-6" />
                      QUERO COMEÇAR AGORA
                    </a>
                  </Button>
                </motion.div>

                <motion.div
                  className="text-sm text-gray-600 pt-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1.0 }}
                >
                  <p className="mb-2 font-medium">Mais de 500 empresas confiam no ADDtime</p>
                  <p>Junte-se aos líderes que já modernizaram seu controle de ponto</p>
                </motion.div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  )
}
