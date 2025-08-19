"use client"

export function InfiniteClientsCarousel() {
  const clients = [
    { name: "Metalúrgica Silva", logo: "/images/cliente1.png" },
    { name: "TechFlow Startup", logo: "/images/cliente1.png" },
    { name: "Construtora Mendes", logo: "/images/cliente1.png" },
    { name: "Indústria ABC", logo: "/images/cliente1.png" },
    { name: "Comércio XYZ", logo: "/images/cliente1.png" },
    { name: "Empresa DEF", logo: "/images/cliente1.png" },
    { name: "Grupo GHI", logo: "/images/cliente1.png" },
    { name: "Corporação JKL", logo: "/images/cliente1.png" },
  ]

  // Duplicate clients for seamless loop
  const duplicatedClients = [...clients, ...clients]

  return (
    <section className="py-6 bg-white border-y border-slate-100 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 md:mb-12">
          <h3 className="text-lg font-semibold text-slate-700 mb-2">
            Mais de <span className="text-blue-600">500 empresas</span> confiam no ADDtime
          </h3>
          <p className="text-slate-600">Junte-se aos líderes que já modernizaram seu controle de ponto</p>
        </div>

        <div className="relative">
          <div className="flex animate-scroll">
            {duplicatedClients.map((client, index) => (
              <div
                key={`${client.name}-${index}`}
                className="flex-shrink-0 mx-4 md:mx-8 flex items-center justify-center"
              >
                <img
                  src={client.logo || "/images/cliente1.png"}
                  alt={client.name}
                  className="h-16 md:h-24 opacity-100 transition-opacity duration-300 object-contain"
                />
              </div>
            ))}
          </div>

          {/* Gradient overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent pointer-events-none"></div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  )
}
