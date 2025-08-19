"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"

type PointConfirmationProps = {
  title?: string
  description?: string
  primaryCtaText?: string
  primaryCtaHref?: string
  autoCloseSeconds?: number
}

export function PointConfirmationMockup({
  title = "Ponto registrado com sucesso!",
  description = "Em instantes consulte seu ponto e comprovante no espelho de pontos",
  primaryCtaText = "Visualizar recibo de ponto",
  primaryCtaHref = "#",
  autoCloseSeconds = 40,
}: PointConfirmationProps) {
  const [open, setOpen] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(autoCloseSeconds)

  useEffect(() => {
    if (!open) return
    setSecondsLeft(autoCloseSeconds)
    const interval = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(interval)
          setOpen(false)
          return 0
        }
        return s - 1
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [open, autoCloseSeconds])

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <Button onClick={() => setOpen(true)} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full">
            Simular batida de ponto
          </Button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <div className="relative bg-white rounded-[28px] shadow-2xl w-[92%] max-w-[420px] mx-auto p-6 sm:p-8">
            <h3 className="text-center text-xl sm:text-2xl font-semibold text-slate-900 mb-6">{title}</h3>

            <div className="flex items-center justify-center mb-6">
              <div className="relative w-48 h-48">
                <Image src="/rep-c-facial.png" alt="Confirmação" fill className="object-contain" />
              </div>
            </div>

            <p className="text-slate-600 text-center italic leading-relaxed mb-6">
              {description}
            </p>

            <div className="space-y-4">
              <Button asChild className="w-full h-12 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-sm sm:text-base font-semibold">
                <a href={primaryCtaHref} target="_blank" rel="noopener noreferrer">{primaryCtaText}</a>
              </Button>
              <button
                className="w-full h-11 rounded-full bg-slate-100 text-blue-700 font-medium shadow-sm border border-slate-200"
                onClick={() => setOpen(false)}
              >
                Fechar ({Math.max(0, secondsLeft - 1)})
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}


