"use client"

import { ExternalLink, Github, Layers } from "lucide-react"
import { Button } from "@/components/ui/button"

const projects = [
  {
    title: "Galego Relojoeiro",
    type: "Sistema de Gestão",
    description: "Plataforma completa de gerenciamento para relojoaria, integrando controle de ordens de serviço, vendas, estoque e geração de relatórios. Solução desenvolvida para otimizar operações e aumentar a eficiência do negócio.",
    stack: ["React", "TypeScript", "Material UI", "Node.js", "TypeORM", "PostgreSQL"],
    github: "#",
    demo: "#",
    featured: true,
  },
  {
    title: "Controle de Produção",
    type: "Sistema Empresarial",
    description: "Sistema interno para monitoramento de produtividade industrial. Realiza registro de operações por colaborador, cálculo de métricas em tempo real, cards de resumo individual e dashboard gerencial com visão completa da operação.",
    stack: ["React", "TypeScript", "Material UI", "Node.js", "TypeORM", "PostgreSQL", "Docker"],
    github: "#",
    demo: "#",
    featured: true,
  },
  {
    title: "Sistema Help Desk",
    type: "Gestão de Chamados",
    description: "Plataforma de suporte técnico interno com abertura de chamados por setores, acompanhamento em tempo real via WebSocket, histórico de interações e gestão completa de tickets para equipes de TI.",
    stack: ["React", "TypeScript", "Material UI", "Node.js", "TypeORM", "PostgreSQL", "Socket.IO"],
    github: "#",
    demo: "#",
    featured: true,
  },
  {
    title: "NetSentinel",
    type: "Monitoramento de Rede",
    description: "Ferramenta de escaneamento e monitoramento de infraestrutura de rede. Oferece visibilidade de ativos, identificação de dispositivos conectados e análise de segurança para ambientes corporativos.",
    stack: ["React", "TypeScript", "CSS", "Node.js", "TypeORM", "Python", "nmap"],
    github: "#",
    demo: "#",
    featured: false,
  },
  {
    title: "Landing Page HelpTep",
    type: "Landing Page",
    description: "Página de conversão desenvolvida com foco em apresentação de serviços e captação de leads. Design moderno e otimizado para performance e SEO.",
    stack: ["React", "TypeScript", "CSS"],
    github: "#",
    demo: "#",
    featured: false,
  },
  {
    title: "Landing Page BarberLup",
    type: "Site Institucional",
    description: "Site institucional para barbearia com presença digital completa. Apresentação de serviços, galeria de trabalhos e integração com sistema de agendamento online.",
    stack: ["HTML", "CSS", "JavaScript"],
    github: "#",
    demo: "#",
    featured: false,
  },
]

export function ProjectsSection() {
  const featuredProjects = projects.filter((p) => p.featured)
  const otherProjects = projects.filter((p) => !p.featured)

  return (
    <section id="projetos" className="py-24 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--glow)_0%,_transparent_50%)] opacity-30" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Projetos em <span className="text-primary">Destaque</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-6" />
          <p className="text-muted-foreground text-lg">
            Soluções desenvolvidas para resolver problemas reais de empresas
          </p>
        </div>

        {/* Featured Projects */}
        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {featuredProjects.map((project, index) => (
            <div
              key={index}
              className="group relative p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 flex flex-col"
            >
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
              
              <div className="relative z-10 flex flex-col h-full">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Layers className="w-6 h-6 text-primary" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                    {project.type}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>

                {/* Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.stack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 rounded-md bg-secondary/50 border border-border text-xs text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > 5 && (
                    <span className="px-2 py-1 rounded-md bg-secondary/50 border border-border text-xs text-muted-foreground">
                      +{project.stack.length - 5}
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-3 mt-auto">
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="flex-1 border-border hover:border-primary/50"
                  >
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4 mr-2" />
                      Código
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="sm"
                    className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    <a href={project.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Demo
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Other Projects */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherProjects.map((project, index) => (
            <div
              key={index}
              className="group p-5 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-primary font-medium">{project.type}</span>
                <div className="flex gap-2">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="Ver código no GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="Ver demonstração"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
              
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {project.title}
              </h3>
              
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {project.stack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded text-xs text-muted-foreground bg-secondary/30"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
