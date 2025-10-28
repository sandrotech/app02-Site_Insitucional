import Link from "next/link"
import { ArrowRight, CheckCircle2, Zap, Shield, Clock, Wrench, Lightbulb, Palette } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

export default function ServicesPage() {
  const mainServices = [
    {
      title: "Fachadas ACM",
      description:
        "Revestimento em Alumínio Composto (ACM) para fachadas comerciais e corporativas. Material moderno, durável e com excelente custo-benefício.",
      icon: Palette,
      features: [
        "Projeto arquitetônico personalizado",
        "Instalação com estrutura metálica",
        "Resistente a intempéries e raios UV",
        "Acabamento premium com diversas cores",
        "Manutenção simples e durabilidade",
        "Garantia de 5 anos",
      ],
      benefits: [
        "Valoriza o imóvel comercial",
        "Moderniza a aparência do estabelecimento",
        "Proteção térmica e acústica",
        "Instalação rápida sem grandes obras",
      ],
      image: "/acm-facade-installation-process.jpg",
    },
    {
      title: "Letreiros Luminosos LED",
      description:
        "Letreiros com iluminação LED de alta eficiência. Destaque sua marca 24 horas por dia com tecnologia de ponta e baixo consumo energético.",
      icon: Lightbulb,
      features: [
        "Tecnologia LED de última geração",
        "Baixo consumo de energia (até 80% de economia)",
        "Iluminação uniforme e brilhante",
        "Letras caixas, frontlit ou backlit",
        "Controle de intensidade luminosa",
        "Garantia de 2 anos",
      ],
      benefits: [
        "Visibilidade 24 horas por dia",
        "Economia na conta de energia",
        "Maior durabilidade que neon tradicional",
        "Manutenção reduzida",
      ],
      image: "/led-sign-manufacturing-workshop.jpg",
    },
    {
      title: "Placas e Sinalização",
      description:
        "Sinalização interna e externa em diversos materiais. Orientação, identificação e comunicação visual para seu negócio.",
      icon: Wrench,
      features: [
        "Placas em ACM, acrílico, PVC e alumínio",
        "Sinalização de segurança e emergência",
        "Totens e displays informativos",
        "Adesivos e plotagens personalizadas",
        "Placas iluminadas ou não iluminadas",
        "Instalação profissional incluída",
      ],
      benefits: [
        "Melhora a experiência do cliente",
        "Comunicação clara e eficiente",
        "Conformidade com normas de segurança",
        "Reforça a identidade visual",
      ],
      image: "/custom-business-signage-examples.jpg",
    },
  ]

  const additionalServices = [
    {
      title: "Projeto e Design",
      description: "Desenvolvimento de projetos personalizados com visualização 3D antes da execução.",
      icon: Palette,
    },
    {
      title: "Instalação Profissional",
      description: "Equipe técnica especializada com equipamentos adequados para instalação segura.",
      icon: Wrench,
    },
    {
      title: "Manutenção Preventiva",
      description: "Serviços de manutenção para garantir a durabilidade e funcionamento perfeito.",
      icon: Shield,
    },
    {
      title: "Atendimento Rápido",
      description: "Orçamento em até 24 horas e execução com prazos definidos e cumpridos.",
      icon: Clock,
    },
  ]

  const process = [
    {
      step: "01",
      title: "Consulta Inicial",
      description: "Entendemos suas necessidades e visitamos o local para avaliação técnica.",
    },
    {
      step: "02",
      title: "Projeto e Orçamento",
      description: "Desenvolvemos o projeto com visualização 3D e apresentamos orçamento detalhado.",
    },
    {
      step: "03",
      title: "Aprovação e Produção",
      description: "Após aprovação, iniciamos a fabricação com materiais de primeira qualidade.",
    },
    {
      step: "04",
      title: "Instalação",
      description: "Nossa equipe realiza a instalação com segurança e acabamento profissional.",
    },
    {
      step: "05",
      title: "Entrega e Garantia",
      description: "Entregamos o projeto finalizado com garantia e suporte pós-venda.",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-6 text-sm px-4 py-2" variant="secondary">
              Nossos Serviços
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 text-balance leading-tight">
              Soluções Completas em <span className="text-primary">Comunicação Visual</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground text-pretty leading-relaxed">
              Do projeto à instalação, oferecemos serviços especializados com acabamento profissional e garantia de
              qualidade
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            {mainServices.map((service, index) => {
              const Icon = service.icon
              const isEven = index % 2 === 0

              return (
                <div
                  key={index}
                  className={`grid lg:grid-cols-2 gap-12 items-center ${isEven ? "" : "lg:grid-flow-dense"}`}
                >
                  {/* Image */}
                  <div className={`${isEven ? "" : "lg:col-start-2"}`}>
                    <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-xl">
                      <img
                        src={service.image || "/placeholder.svg"}
                        alt={service.title}
                        className="object-cover w-full h-full"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`${isEven ? "" : "lg:col-start-1 lg:row-start-1"}`}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <h2 className="text-3xl md:text-4xl font-display font-bold">{service.title}</h2>
                    </div>

                    <p className="text-lg text-muted-foreground mb-6 leading-relaxed">{service.description}</p>

                    <div className="mb-6">
                      <h3 className="text-xl font-display font-bold mb-4">O que está incluído:</h3>
                      <ul className="grid sm:grid-cols-2 gap-3">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-muted/50 rounded-lg p-6 mb-6">
                      <h3 className="text-lg font-display font-bold mb-3 flex items-center gap-2">
                        <Zap className="w-5 h-5 text-primary" />
                        Benefícios
                      </h3>
                      <ul className="space-y-2">
                        {service.benefits.map((benefit, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                            <span className="text-sm text-muted-foreground">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Button asChild size="lg" className="glow-primary-hover">
                      <Link href="/orcamento">
                        Solicitar Orçamento
                        <ArrowRight className="ml-2 w-5 h-5" />
                      </Link>
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <Separator className="container mx-auto" />

      {/* Additional Services */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4" variant="outline">
              Serviços Adicionais
            </Badge>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-balance">
              Suporte Completo do Início ao Fim
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
              Além dos serviços principais, oferecemos todo o suporte necessário para seu projeto
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {additionalServices.map((service, index) => {
              const Icon = service.icon
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4" variant="outline">
              Nosso Processo
            </Badge>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-balance">Como Trabalhamos</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
              Um processo transparente e eficiente para garantir o melhor resultado
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {process.map((item, index) => (
                <div key={index} className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-display font-bold text-xl">
                      {item.step}
                    </div>
                  </div>
                  <div className="flex-1 pt-2">
                    <h3 className="text-2xl font-display font-bold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto border-2 border-primary/20 shadow-xl">
            <CardContent className="p-8 md:p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 text-balance">
                Pronto para Começar seu Projeto?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 text-pretty leading-relaxed max-w-2xl mx-auto">
                Entre em contato agora e receba um orçamento personalizado sem compromisso. Nossa equipe está pronta
                para transformar sua visão em realidade!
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
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
