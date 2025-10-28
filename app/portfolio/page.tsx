"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

export default function PortfolioPage() {
  const categories = ["Todos", "Fachadas ACM", "Letreiros LED", "Placas e Sinalização"]
  const [activeCategory, setActiveCategory] = useState("Todos")

  const projects = [
    {
      title: "Fachada Comercial Shopping Center",
      category: "Fachadas ACM",
      description: "Revestimento completo em ACM preto com detalhes em alumínio escovado",
      image: "acm-facade-installation-process.jpg",
      tags: ["ACM", "Comercial", "Grande Porte"],
    },
    {
      title: "Letreiro Luminoso Restaurante Premium",
      category: "Letreiros LED",
      description: "Letras caixas com LED frontal e lateral, acabamento em aço inox",
      image: "acm-facade-installation-process.jpg",
      tags: ["LED", "Gastronomia", "Iluminado"],
    },
    {
      title: "Sinalização Corporativa Edifício",
      category: "Placas e Sinalização",
      description: "Sistema completo de sinalização interna e externa em ACM e acrílico",
      image: "acm-facade-installation-process.jpg",
      tags: ["Corporativo", "Sinalização", "Completo"],
    },
    {
      title: "Fachada Clínica Médica",
      category: "Fachadas ACM",
      description: "ACM branco com recorte para logo em LED backlit",
      image: "acm-facade-installation-process.jpg",
      tags: ["ACM", "Saúde", "LED"],
    },
    {
      title: "Letreiro Farmácia 24h",
      category: "Letreiros LED",
      description: "Letreiro em LED verde com alta visibilidade e baixo consumo",
      image: "acm-facade-installation-process.jpg",
      tags: ["LED", "Varejo", "24 horas"],
    },
    {
      title: "Totem Identificação Condomínio",
      category: "Placas e Sinalização",
      description: "Totem em ACM com iluminação interna e placa de identificação",
      image: "acm-facade-installation-process.jpg",
      tags: ["Totem", "Residencial", "Iluminado"],
    },
    {
      title: "Fachada Loja de Roupas",
      category: "Fachadas ACM",
      description: "ACM colorido com aplicação de adesivo e letreiro em relevo",
      image: "acm-facade-installation-process.jpg",
      tags: ["ACM", "Varejo", "Moderno"],
    },
    {
      title: "Letreiro Hotel Boutique",
      category: "Letreiros LED",
      description: "Letras em acrílico com LED backlit e efeito neon",
      image: "acm-facade-installation-process.jpg",
      tags: ["LED", "Hotelaria", "Premium"],
    },
    {
      title: "Placas Direcionais Shopping",
      category: "Placas e Sinalização",
      description: "Sistema de wayfinding completo com placas suspensas e de parede",
      image: "acm-facade-installation-process.jpg",
      tags: ["Wayfinding", "Shopping", "Sistema"],
    },
  ]

  const filteredProjects =
    activeCategory === "Todos" ? projects : projects.filter((project) => project.category === activeCategory)

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-6 text-sm px-4 py-2" variant="secondary">
              Nosso Portfólio
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 text-balance leading-tight">
              Projetos que <span className="text-primary">Transformam</span> Negócios
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground text-pretty leading-relaxed">
              Conheça alguns dos nossos trabalhos realizados com excelência e dedicação
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 border-b border-border sticky top-20 bg-background/95 backdrop-blur-sm z-40">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <Filter className="w-5 h-5 text-muted-foreground" />
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                onClick={() => setActiveCategory(category)}
                className={activeCategory === category ? "glow-primary" : "bg-transparent"}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <Card key={index} className="overflow-hidden group hover:shadow-xl transition-shadow">
                <div className="aspect-[4/3] relative overflow-hidden bg-muted">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-background translate-y-4 group-hover:translate-y-0 transition-transform">
                    <Badge className="mb-2 bg-primary text-primary-foreground">{project.category}</Badge>
                    <h3 className="text-xl font-display font-bold mb-2">{project.title}</h3>
                    <p className="text-sm text-background/90">{project.description}</p>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-lg text-muted-foreground">Nenhum projeto encontrado nesta categoria.</p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-4xl font-display font-bold text-primary mb-2">500+</div>
                <div className="text-sm text-muted-foreground">Projetos Concluídos</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-4xl font-display font-bold text-primary mb-2">15+</div>
                <div className="text-sm text-muted-foreground">Anos de Experiência</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-4xl font-display font-bold text-primary mb-2">98%</div>
                <div className="text-sm text-muted-foreground">Clientes Satisfeitos</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-4xl font-display font-bold text-primary mb-2">100%</div>
                <div className="text-sm text-muted-foreground">Garantia de Qualidade</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto border-2 border-primary/20 shadow-xl">
            <CardContent className="p-8 md:p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 text-balance">
                Seu Projeto Pode Ser o Próximo!
              </h2>
              <p className="text-lg text-muted-foreground mb-8 text-pretty leading-relaxed max-w-2xl mx-auto">
                Transforme a fachada do seu negócio com a mesma qualidade e dedicação que aplicamos em todos os nossos
                projetos
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button asChild size="lg" className="glow-primary-hover text-lg px-8">
                  <Link href="/orcamento">
                    Solicitar Orçamento
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="text-lg px-8 bg-transparent">
                  <Link href="/servicos">Conhecer Serviços</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
