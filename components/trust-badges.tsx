import { Shield, Award, Lock, Zap, Users, Star } from "lucide-react"

export function TrustBadges() {
  const badges = [
    {
      icon: <Shield className="h-6 w-6 text-green-600" />,
      title: "LGPD",
      subtitle: "Compliant",
    },
    {
      icon: <Lock className="h-6 w-6 text-blue-600" />,
      title: "SSL",
      subtitle: "Seguro",
    },
    {
      icon: <Award className="h-6 w-6 text-purple-600" />,
      title: "ISO 27001",
      subtitle: "Certificado",
    },
    {
      icon: <Zap className="h-6 w-6 text-yellow-600" />,
      title: "99.9%",
      subtitle: "Uptime",
    },
    {
      icon: <Users className="h-6 w-6 text-indigo-600" />,
      title: "500+",
      subtitle: "Clientes",
    },
    {
      icon: <Star className="h-6 w-6 text-orange-600" />,
      title: "4.9/5",
      subtitle: "Avaliação",
    },
  ]

  return (
    <section className="py-12 bg-slate-50 border-y border-slate-200">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h3 className="text-lg font-semibold text-slate-700 mb-2">Certificações e Garantias</h3>
          <p className="text-slate-600 text-sm">Tecnologia segura e confiável para sua empresa</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {badges.map((badge, index) => (
            <div key={index} className="text-center group">
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 group-hover:shadow-md transition-all duration-300">
                <div className="flex justify-center mb-2">{badge.icon}</div>
                <div className="font-bold text-slate-900 text-sm">{badge.title}</div>
                <div className="text-xs text-slate-600">{badge.subtitle}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
