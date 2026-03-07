"use client"

import { Sparkles, Zap, TrendingUp } from "lucide-react"

const pillars = [
  {
    icon: Sparkles,
    title: "Clareza",
    description: "Código limpo, documentado e fácil de entender. A simplicidade é a sofisticação suprema.",
  },
  {
    icon: Zap,
    title: "Propósito",
    description: "Cada linha de código deve resolver um problema real. Desenvolvimento orientado a impacto.",
  },
  {
    icon: TrendingUp,
    title: "Evolução",
    description: "Melhoria contínua em cada iteração. Aprender, adaptar e crescer constantemente.",
  },
]

export function PhilosophySection() {
  return (
    <section className="py-24 relative bg-secondary/20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--glow)_0%,_transparent_50%)] opacity-30" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Filosofia de <span className="text-primary">Desenvolvimento</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-6" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Desenvolver software vai muito além de escrever código funcional. É sobre criar 
              <span className="text-foreground"> soluções claras, eficientes, escaláveis e colaborativas</span>, 
              sempre com foco em entregar valor real.
            </p>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              Construo produtos que resolvem problemas de forma inteligente, mantendo atenção 
              especial à <span className="text-foreground">performance, segurança, manutenção e boas práticas</span>. 
              Valorizo ambientes onde a comunicação é aberta, o aprendizado é constante e o 
              conhecimento é compartilhado.
            </p>

            {/* Pillars */}
            <div className="grid sm:grid-cols-3 gap-4 pt-6">
              {pillars.map((pillar, index) => (
                <div
                  key={index}
                  className="p-4 rounded-xl bg-card border border-border text-center hover:border-primary/50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-3">
                    <pillar.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h4 className="font-semibold text-foreground mb-1">{pillar.title}</h4>
                  <p className="text-xs text-muted-foreground">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Code Block */}
          <div className="relative">
            <div className="absolute -inset-4 bg-primary/5 rounded-3xl blur-2xl" />
            
            <div className="relative bg-card border border-border rounded-2xl overflow-hidden">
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
              <div className="p-6 font-mono text-sm overflow-x-auto">
                <pre className="text-muted-foreground">
                  <code>
                    <span className="text-primary">function</span>{" "}
                    <span className="text-foreground">desenvolverProjeto</span>
                    {"("}
                    {"\n"}
                    {"  "}
                    <span className="text-yellow-400">clareza</span>
                    {": "}
                    <span className="text-primary">boolean</span>
                    {","}
                    {"\n"}
                    {"  "}
                    <span className="text-yellow-400">proposito</span>
                    {": "}
                    <span className="text-primary">boolean</span>
                    {"\n"}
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
                    {"\n"}
                    {"      "}
                    <span className="text-green-400">{'"Precisa buscar clareza e propósito."'}</span>
                    {"\n"}
                    {"    );"}
                    {"\n"}
                    {"  }"}
                    {"\n\n"}
                    {"  "}
                    <span className="text-primary">const</span>{" "}
                    <span className="text-foreground">base</span>
                    {" = "}
                    <span className="text-foreground">construirSolucao</span>
                    {"("}
                    {"\n"}
                    {"    clareza,"}
                    {"\n"}
                    {"    proposito"}
                    {"\n"}
                    {"  );"}
                    {"\n\n"}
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
    </section>
  )
}
