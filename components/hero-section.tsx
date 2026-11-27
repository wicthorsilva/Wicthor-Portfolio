"use client"

import { ArrowRight, Github, Linkedin, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--glow)_0%,_transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_oklch(0.5_0.15_280_/_0.15)_0%,_transparent_40%)]" />
      
      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border text-sm text-muted-foreground">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                Disponível para novos projetos
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance">
                <span className="text-foreground">Wicthor Silva</span>
              </h1>
              
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-primary">
                Desenvolvedor Full Stack
              </h2>
              
              <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
                Transformo desafios complexos em soluções digitais escaláveis e eficientes. 
                Especialista em criar sistemas que geram impacto real para empresas.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="group bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <a href="#projetos">
                  Ver Projetos
                  <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-border hover:bg-secondary"
              >
                <a href="#contato">
                  Entrar em Contato
                </a>
              </Button>
            </div>

            <div className="flex items-center gap-4 pt-4">
              <a
                href="https://github.com/wicthorsilva"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-secondary/50 border border-border text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/wicthorsilva"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-secondary/50 border border-border text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Right Content - Code Block */}
          <div className="hidden lg:block">
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute -inset-4 bg-primary/10 rounded-3xl blur-3xl" />
              
              <div className="relative bg-card border border-border rounded-2xl overflow-hidden shadow-2xl">
                {/* Terminal Header */}
                <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <span className="text-xs text-muted-foreground ml-2">filosofia.ts</span>
                </div>
                
                {/* Code Content */}
                <div className="p-6 font-mono text-sm">
                  <pre className="text-muted-foreground">
                    <code>
                      <span className="text-primary">function</span>{" "}
                      <span className="text-foreground">desenvolverProjeto</span>
                      {"("}
                      <span className="text-yellow-400">clareza</span>
                      {": "}
                      <span className="text-primary">boolean</span>
                      {", "}
                      <span className="text-yellow-400">proposito</span>
                      {": "}
                      <span className="text-primary">boolean</span>
                      {") {"}
                      {"\n"}
                      {"  "}
                      <span className="text-primary">if</span>
                      {" (!clareza || !proposito) {"}
                      {"\n"}
                      {"    "}
                      <span className="text-primary">throw new</span>{" "}
                      <span className="text-foreground">Error</span>
                      {"("}
                      <span className="text-green-400">{'"Precisa buscar clareza e propósito."'}</span>
                      {");"}
                      {"\n"}
                      {"  }"}
                      {"\n\n"}
                      {"  "}
                      <span className="text-primary">const</span>{" "}
                      <span className="text-foreground">base</span>
                      {" = "}
                      <span className="text-foreground">construirSolucao</span>
                      {"(clareza, proposito);"}
                      {"\n"}
                      {"  "}
                      <span className="text-primary">const</span>{" "}
                      <span className="text-foreground">resultado</span>
                      {" = "}
                      <span className="text-foreground">aplicarMelhorias</span>
                      {"(base);"}
                      {"\n\n"}
                      {"  "}
                      <span className="text-primary">return</span>
                      {" resultado."}
                      <span className="text-foreground">comEvolucao</span>
                      {"();"}
                      {"\n"}
                      {"}"}
                    </code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground animate-bounce">
          <span className="text-xs">Role para explorar</span>
          <ChevronDown className="w-5 h-5" />
        </div>
      </div>
    </section>
  )
}
