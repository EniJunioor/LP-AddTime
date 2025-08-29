import { MessageCircle, Phone, Mail, MapPin, Clock, Facebook, Instagram, Linkedin } from "lucide-react"

export function Footer() {
  const whatsappUrl = "https://wa.me/5511999999999?text=Olá! Quero conhecer o Add Time!"

  return (
    <footer className="bg-slate-900 text-white py-16">
      <div className="container mx-auto px-4">
        {/* Desktop Footer */}
        <div className="hidden md:grid md:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src="/LogoAddtime.png" alt="Add Time" className="h-8 brightness-0 invert" />
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Controle de ponto inteligente para empresas modernas. Tecnologia 100% brasileira.
            </p>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-bold text-lg">Contato</h4>
            <div className="space-y-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span className="text-sm">WhatsApp</span>
              </a>
              <a
                href="tel:+5516999999999"
                className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span className="text-sm">(16) 99999-9999</span>
              </a>
              <a
                href="mailto:contato@addtime.com.br"
                className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span className="text-sm">contato@addtime.com.br</span>
              </a>
              <div className="flex items-start gap-3 text-slate-400">
                <MapPin className="h-4 w-4 mt-0.5" />
                <span className="text-sm">
                  Franca-SP
                  <br />
                  Brasil
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-bold text-lg">Links Rápidos</h4>
            <div className="space-y-3">
              <a href="#beneficios" className="block text-slate-400 hover:text-white transition-colors text-sm">
                Benefícios
              </a>
              <a href="#demo" className="block text-slate-400 hover:text-white transition-colors text-sm">
                Demonstração
              </a>
              <a href="#planos" className="block text-slate-400 hover:text-white transition-colors text-sm">
                Planos
              </a>
              <a href="#sobre" className="block text-slate-400 hover:text-white transition-colors text-sm">
                Sobre Nós
              </a>
            </div>
          </div>

          {/* Business Hours */}
          <div className="space-y-4">
            <h4 className="font-bold text-lg">Atendimento</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-slate-400">
                <Clock className="h-4 w-4 mt-0.5" />
                <div className="text-sm">
                  <div>Segunda a Sexta</div>
                  <div>8h às 18h</div>
                </div>
              </div>
              <div className="text-slate-400 text-sm">
                <div>Sábados: 8h às 12h</div>
                <div>Domingos: Fechado</div>
              </div>
            </div>

            {/* Social Media */}
            <div className="pt-4">
              <h5 className="font-semibold mb-3">Redes Sociais</h5>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors"
                >
                  <Facebook className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Footer - Simplified */}
        <div className="md:hidden space-y-8 mb-8">
          {/* Company Info */}
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <img src="/LogoAddtime.png" alt="Add Time" className="h-8 brightness-0 invert" />
            </div>
            <p className="text-slate-400 text-sm">
              Controle de ponto inteligente para empresas modernas
            </p>
          </div>

          {/* Essential Contact */}
          <div className="text-center space-y-4">
            <h4 className="font-bold text-lg">Contato</h4>
            <div className="space-y-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span className="text-sm">WhatsApp</span>
              </a>
              <a
                href="tel:+5516999999999"
                className="block text-slate-400 hover:text-white transition-colors"
              >
                <span className="text-sm">(16) 99999-9999</span>
              </a>
            </div>
          </div>

          {/* Social Media */}
          <div className="text-center">
            <h5 className="font-semibold mb-3">Redes Sociais</h5>
            <div className="flex justify-center gap-3">
              <a
                href="#"
                className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-slate-400 text-sm text-center md:text-left">© 2024 Add Time. Todos os direitos reservados.</div>
            <div className="hidden md:flex gap-6 text-sm">
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                Termos de Uso
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                LGPD
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
