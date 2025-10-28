import Link from "next/link"
import { MapPin, Phone, Clock, Instagram, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-display font-bold text-xl">CV</span>
              </div>
              <span className="font-display font-bold text-lg">Comunicação Visual</span>
            </div>
            <p className="text-sm text-background/80 leading-relaxed">
              Especialistas em fachadas ACM, letreiros luminosos e sinalização visual. Projeto, fabricação e instalação
              completa.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-lg mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-background/80 hover:text-primary transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link href="/servicos" className="text-sm text-background/80 hover:text-primary transition-colors">
                  Serviços
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-sm text-background/80 hover:text-primary transition-colors">
                  Portfólio
                </Link>
              </li>
              <li>
                <Link href="/sobre" className="text-sm text-background/80 hover:text-primary transition-colors">
                  Quem Somos
                </Link>
              </li>
              <li>
                <Link href="/orcamento" className="text-sm text-background/80 hover:text-primary transition-colors">
                  Orçamento
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display font-bold text-lg mb-4">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-1 flex-shrink-0" />
                <div>
                  <a
                    href="tel:+5585999999999"
                    className="text-sm text-background/80 hover:text-primary transition-colors"
                  >
                    (85) 99999-9999
                  </a>
                  <p className="text-xs text-background/60">WhatsApp disponível</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-1 flex-shrink-0" />
                <a
                  href="mailto:contato@comunicacaovisual.com.br"
                  className="text-sm text-background/80 hover:text-primary transition-colors"
                >
                  contato@comunicacaovisual.com.br
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span className="text-sm text-background/80">Fortaleza, CE - Atendemos toda região</span>
              </li>
            </ul>
          </div>

          {/* Hours and Social */}
          <div>
            <h3 className="font-display font-bold text-lg mb-4">Horário</h3>
            <div className="flex items-start gap-2 mb-6">
              <Clock className="w-4 h-4 mt-1 flex-shrink-0" />
              <div className="text-sm text-background/80">
                <p>Seg - Sex: 8h às 18h</p>
                <p>Sáb: 8h às 12h</p>
              </div>
            </div>
            <div>
              <h4 className="font-display font-bold text-sm mb-3">Redes Sociais</h4>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-background/80 hover:text-primary transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>@comunicacaovisual</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 mt-8 pt-8 text-center">
          <p className="text-sm text-background/60">
            © {new Date().getFullYear()} Comunicação Visual. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
