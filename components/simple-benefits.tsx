"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import { FileText, Laptop, Smartphone, Zap, MessageCircle } from 'lucide-react'
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export function SimpleBenefits() {
  const whatsappUrl = "https://wa.me/5511999999999?text=Olá! Quero conhecer os benefícios do Add Time!"
  
  const [openCard, setOpenCard] = useState<number | null>(null)

  const benefits = [
    {
      icon: <Smartphone className="h-6 w-6" />,
      title: "Registro por app, cartão, facial ou biometria",
      description: "Múltiplas formas de identificação para máxima flexibilidade"
    },
    {
      icon: <FileText className="h-6 w-6" />,
      title: "Relatórios prontos para envio ao contador",
      description: "Documentação automática e organizada"
    },
    {
      icon: <Laptop className="h-6 w-6" />,
      title: "Controle remoto de acessos",
      description: "Gestão completa de qualquer lugar"
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  }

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

  const cardVariants = {
    closed: { 
      width: "80px", 
      height: "80px"
    },
    open: { 
      width: "320px", 
      height: "120px",
      transition: {
        duration: 0.4
      }
    }
  }

  const contentVariants = {
    hidden: { opacity: 0, x: -20, scale: 0.9 },
    visible: { 
      opacity: 1, 
      x: 0,
      scale: 1,
      transition: {
        duration: 0.3
      }
    }
  }

  const handleCardClick = (cardId: number) => {
    if (openCard === cardId) {
      setOpenCard(null) // Fecha o card se já estiver aberto
    } else {
      setOpenCard(cardId) // Abre o card clicado e fecha os outros
    }
  }

  return (
    <section id="beneficios" className="py-16 md:py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-12 md:gap-16 items-center">
            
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
                    width={300} 
                    height={400}
                    className="w-auto h-auto max-w-full"
                    priority
                  />
                </motion.div>
              </div>
            </motion.div>

            {/* Center - Main Text */}
            <motion.div 
              className="order-1 lg:order-2 text-center lg:text-left"
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="space-y-6">
                <motion.h2 
                  className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight"
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  SUA EMPRESA NO CONTROLE,{" "}
                  <span className="text-blue-600">EM QUALQUER LUGAR!</span>
                </motion.h2>
                
                <motion.p 
                  className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-lg mx-auto lg:mx-0"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  Registro via app, relatórios automáticos e liberação de acesso em tempo real.
                </motion.p>

                <motion.div 
                  className="pt-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                >
                  <Button
                    size="lg"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                    asChild
                  >
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                      <Zap className="mr-2 h-5 w-5" />
                      → a definir
                    </a>
                  </Button>
                </motion.div>

                <motion.div
                  className="text-sm text-gray-500"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                >
                  <p className="mb-2">Mais de 500 empresas confiam no ADDtime</p>
                  <p>Junte-se aos líderes que já modernizaram seu controle de ponto</p>
                </motion.div>
              </div>
            </motion.div>

            {/* Right Side - Benefits Cards */}
            <motion.div 
              className="order-3 lg:order-3"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="space-y-6">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    className="relative"
                    variants={itemVariants}
                    custom={index}
                  >
                    <motion.div
                      className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl shadow-lg overflow-hidden cursor-pointer"
                      variants={cardVariants}
                      initial="closed"
                      animate={openCard === index ? "open" : "closed"}
                      onClick={() => handleCardClick(index)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <div className="flex items-center h-full">
                        {/* Icon */}
                        <div className="flex-shrink-0 p-4 text-white">
                          {benefit.icon}
                        </div>
                        
                        {/* Content */}
                        <AnimatePresence>
                          {openCard === index && (
                            <motion.div
                              className="text-white p-4 flex-1"
                              variants={contentVariants}
                              initial="hidden"
                              animate="visible"
                              exit="hidden"
                            >
                              <h3 className="font-bold text-lg mb-2">{benefit.title}</h3>
                              <p className="text-blue-100 text-sm">{benefit.description}</p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </div>

      {/* Bottom Elements */}
      <div className="absolute bottom-8 left-8">
        <motion.div 
          className="w-12 h-12 bg-gray-700 rounded-xl flex items-center justify-center text-white font-bold text-lg cursor-pointer hover:bg-gray-600 transition-colors"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
          whileHover={{ scale: 1.1 }}
        >
          N
        </motion.div>
      </div>

      <div className="absolute bottom-8 right-8">
        <motion.div 
          className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg cursor-pointer hover:bg-green-600 transition-colors"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 1.2 }}
          whileHover={{ scale: 1.1 }}
        >
          <MessageCircle className="h-6 w-6" />
        </motion.div>
      </div>
    </section>
  )
}
