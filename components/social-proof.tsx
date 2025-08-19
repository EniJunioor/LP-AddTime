"use client"

import { useEffect, useState } from "react"
import { Users, Star, TrendingUp } from "lucide-react"

export function SocialProof() {
  const [liveCount, setLiveCount] = useState(12)

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveCount((prev) => Math.floor(Math.random() * 20) + 8)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-8 bg-white border-b border-slate-100">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 text-center">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-slate-600">
              <strong className="text-green-600">{liveCount} pessoas</strong> contrataram hoje
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Star className="h-5 w-5 text-yellow-500 fill-current" />
            <span className="text-sm text-slate-600">
              <strong>4.9/5</strong> no Google (127 avaliações)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-blue-600" />
            <span className="text-sm text-slate-600">
              <strong>500+</strong> empresas confiam no ADDtime
            </span>
          </div>

          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-green-600" />
            <span className="text-sm text-slate-600">
              <strong>30%</strong> economia de tempo
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
