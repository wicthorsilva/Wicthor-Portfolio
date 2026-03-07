"use client"

import { 
  Brain, 
  Shield, 
  Globe2, 
  Rocket, 
  Code, 
  BookOpen 
} from "lucide-react"

const visionItems = [
  {
    icon: Brain,
    title: "Inteligência Artificial",
    description: "Aprofundar conhecimentos em IA para construir soluções que aprendem, automatizam e otimizam processos reais.",
  },
  {
    icon: Shield,
    title: "Cibersegurança & OSINT",
    description: "Explorar segurança da informação e inteligência de fontes abertas, criando ferramentas de proteção proativa.",
  },
  {
    icon: Globe2,
    title: "Projetos Internacionais",
    description: "Atuar em equipes globais, evoluindo com desafios diversos e colaborando com profissionais de diferentes culturas.",
  },
  {
    icon: Rocket,
    title: "Produtos Digitais Próprios",
    description: "Criar soluções independentes voltadas à resolução de problemas reais do mercado.",
  },
  {
    icon: Code,
    title: "Open Source",
    description: "Contribuir ativamente com projetos de código aberto e compartilhar conhecimento com a comunidade dev.",
  },
  {
    icon: BookOpen,
    title: "Produção de Conteúdo",
    description: "Criar tutoriais e conteúdos técnicos para ajudar outros desenvolvedores em sua jornada.",
  },
]

export function VisionSection() {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Visão & <span className="text-primary">Objetivos</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-6" />
          <p className="text-muted-foreground text-lg">
            Para onde estou direcionando minha evolução profissional
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visionItems.map((item, index) => (
            <div
              key={index}
              className="group relative p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 overflow-hidden"
            >
              {/* Subtle Glow on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {item.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
