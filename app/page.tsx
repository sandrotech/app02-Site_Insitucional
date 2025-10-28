import Link from "next/link"
import { ArrowRight, CheckCircle2, Sparkles, Award, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function HomePage() {
  const services = [
    {
      title: "Fachadas ACM",
      description: "Revestimento moderno e durável para sua empresa. Projeto completo com instalação profissional.",
      features: ["Resistente às intempéries", "Acabamento premium", "Instalação rápida"],
      image: "/modern-acm-facade-building-exterior.jpg",
    },
    {
      title: "Letreiros Luminosos",
      description: "Destaque sua marca 24 horas por dia com letreiros LED de alta qualidade e baixo consumo.",
      features: ["Tecnologia LED", "Baixo consumo", "Alta visibilidade"],
      image: "/illuminated-led-business-sign-at-night.jpg",
    },
    {
      title: "Placas e Sinalização",
      description: "Sinalização interna e externa personalizada para orientar e comunicar com eficiência.",
      features: ["Materiais diversos", "Design personalizado", "Instalação incluída"],
      image: "/professional-business-signage-and-wayfinding.jpg",
    },
  ]

  const portfolioItems = [
    {
      title: "Fachada Comercial Premium",
      category: "Fachada ACM",
      image: "/modern-commercial-building-with-acm-facade.jpg",
    },
    {
      title: "Letreiro Luminoso Restaurante",
      category: "Letreiro LED",
      image: "/restaurant-illuminated-sign-at-night.jpg",
    },
    {
      title: "Sinalização Corporativa",
      category: "Placas",
      image: "/corporate-office-signage-and-wayfinding.jpg",
    },
  ]

  const stats = [
    { value: "500+", label: "Projetos Concluídos" },
    { value: "15+", label: "Anos de Experiência" },
    { value: "98%", label: "Clientes Satisfeitos" },
    { value: "24/7", label: "Suporte Disponível" },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 text-sm px-4 py-2" variant="secondary">
              <Sparkles className="w-4 h-4 mr-2" />
              Especialistas em Comunicação Visual
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 text-balance leading-tight">
              Transforme sua Fachada em um <span className="text-primary">Cartão de Visitas</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 text-pretty leading-relaxed max-w-2xl mx-auto">
              Fachadas ACM, letreiros luminosos e sinalização visual de alta qualidade. Do projeto à instalação,
              cuidamos de cada detalhe.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button asChild size="lg" className="glow-primary-hover text-lg px-8">
                <Link href="/orcamento">
                  Solicitar Orçamento Grátis
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg px-8 bg-transparent">
                <Link href="/portfolio">Ver Nossos Projetos</Link>
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <div className="text-3xl lg:text-4xl font-display font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4" variant="outline">
              Nossos Serviços
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4 text-balance">
              Soluções Completas em Comunicação Visual
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
              Oferecemos serviços especializados com acabamento profissional e garantia de qualidade
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video relative overflow-hidden bg-muted">
                  <img
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-display font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">{service.description}</p>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild variant="outline" className="w-full bg-transparent">
                    <Link href="/servicos">
                      Saiba Mais
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
              <Link href="/servicos">
                Ver Todos os Serviços
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4" variant="outline">
              Portfólio
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4 text-balance">
              Projetos que Fazem a Diferença
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
              Confira alguns dos nossos trabalhos recentes e veja a qualidade que entregamos
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioItems.map((item, index) => (
              <Link
                key={index}
                href="/portfolio"
                className="group relative overflow-hidden rounded-lg aspect-[4/3] bg-muted hover:shadow-xl transition-shadow"
              >
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-background translate-y-4 group-hover:translate-y-0 transition-transform">
                  <Badge className="mb-2 bg-primary text-primary-foreground">{item.category}</Badge>
                  <h3 className="text-xl font-display font-bold">{item.title}</h3>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg">
              <Link href="/portfolio">
                Ver Portfólio Completo
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4" variant="outline">
              Por Que Nos Escolher
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4 text-balance">
              Qualidade e Compromisso em Cada Projeto
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-display font-bold mb-3">Experiência Comprovada</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Mais de 15 anos no mercado com centenas de projetos executados com excelência
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="text-xl font-display font-bold mb-3">Garantia de Qualidade</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Materiais premium e acabamento profissional com garantia em todos os serviços
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-xl font-display font-bold mb-3">Prazo Garantido</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Cumprimos os prazos estabelecidos com planejamento e execução eficiente
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10" />
        <div className="container mx-auto px-4 relative">
          <Card className="max-w-4xl mx-auto border-2 border-primary/20 shadow-xl">
            <CardContent className="p-8 md:p-12 text-center">
              <Badge className="mb-6 text-sm px-4 py-2 glow-primary">
                <Sparkles className="w-4 h-4 mr-2" />
                Orçamento Sem Compromisso
              </Badge>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6 text-balance">
                Pronto para Transformar sua Fachada?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 text-pretty leading-relaxed max-w-2xl mx-auto">
                Entre em contato agora e receba um orçamento personalizado. Nossa equipe está pronta para atender você!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button asChild size="lg" className="glow-primary-hover text-lg px-8">
                  <Link href="/orcamento">
                    Solicitar Orçamento
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="text-lg px-8 bg-transparent">
                  <a href="tel:+5585999999999">Ligar Agora: (85) 99999-9999</a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
