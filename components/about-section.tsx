"use client"

import { GraduationCap, Target, Users, Lightbulb } from "lucide-react"

const highlights = [
  {
    icon: GraduationCap,
    title: "Formação Sólida",
    description: "Análise e Desenvolvimento de Sistemas com especialização Full Stack",
  },
  {
    icon: Target,
    title: "Foco em Resultados",
    description: "Desenvolvimento orientado a entregar valor real para empresas",
  },
  {
    icon: Users,
    title: "Colaboração",
    description: "Trabalho em equipe e comunicação eficiente em ambientes ágeis",
  },
  {
    icon: Lightbulb,
    title: "Aprendizado Contínuo",
    description: "Sempre explorando novas tecnologias e metodologias",
  },
]

export function AboutSection() {
  return (
    <section id="sobre" className="py-24 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--glow)_0%,_transparent_70%)] opacity-30" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Sobre <span className="text-primary">Mim</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Sou <span className="text-foreground font-medium">Wicthor Silva</span>, 
              desenvolvedor Full Stack com formação em Análise e Desenvolvimento de Sistemas 
              e certificação pela Comeia Academy. Minha trajetória é guiada pela curiosidade 
              constante e pela paixão por transformar desafios em soluções tecnológicas eficientes.
            </p>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              Ao longo da minha carreira, desenvolvi sistemas completos que otimizam operações 
              empresariais, desde um ERP em operação numa loja real até um assistente com IA
              integrado ao Google e a ferramentas externas via MCP. Meu
              diferencial está na capacidade de unir frontend, backend e banco de dados para 
              criar produtos que realmente fazem a diferença.
            </p>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              Acredito em ambientes colaborativos onde a comunicação é aberta e o conhecimento 
              é compartilhado. Busco constantemente expandir minha atuação, contribuindo com 
              projetos que gerem valor real para pessoas e organizações.
            </p>

            <div className="flex flex-wrap gap-3 pt-4">
              {["Proatividade", "Comunicação", "Problem Solving", "Trabalho em Equipe"].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 rounded-full bg-secondary/50 border border-border text-sm text-muted-foreground"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Highlights Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
