"use client"

import { 
  Code2, 
  Server, 
  Database, 
  Wrench,
  Globe,
  Palette,
  Sparkles
} from "lucide-react"

const skillCategories = [
  {
    title: "Frontend",
    icon: Globe,
    color: "from-cyan-500 to-blue-500",
    skills: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Vite"],
  },
  {
    title: "UI/UX",
    icon: Palette,
    color: "from-pink-500 to-rose-500",
    skills: ["Material UI", "Bootstrap", "Tailwind CSS", "Figma"],
  },
  {
    title: "Backend",
    icon: Server,
    color: "from-green-500 to-emerald-500",
    skills: ["Node.js", "Express", "TypeORM", "Zod", "REST APIs", "Socket.IO", "SSE", "OAuth 2.0"],
  },
  {
    title: "IA & Integrações",
    icon: Sparkles,
    color: "from-teal-400 to-cyan-500",
    skills: ["OpenAI API", "Agentes com ferramentas", "MCP", "Text-to-Speech", "Google APIs"],
  },
  {
    title: "Banco de Dados",
    icon: Database,
    color: "from-orange-500 to-amber-500",
    skills: ["MySQL", "PostgreSQL"],
  },
  {
    title: "DevOps & Tools",
    icon: Wrench,
    color: "from-purple-500 to-violet-500",
    skills: ["Docker", "Docker Compose", "Git", "Tailscale", "WordPress"],
  },
  {
    title: "Outros",
    icon: Code2,
    color: "from-red-500 to-pink-500",
    skills: ["Python", "nmap", "OSINT"],
  },
]

export function SkillsSection() {
  return (
    <section id="habilidades" className="py-24 relative bg-secondary/20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--glow)_0%,_transparent_60%)] opacity-20" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Habilidades <span className="text-primary">Técnicas</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-6" />
          <p className="text-muted-foreground text-lg">
            Stack tecnológica que utilizo para transformar ideias em produtos digitais
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} p-0.5`}>
                  <div className="w-full h-full rounded-xl bg-card flex items-center justify-center">
                    <category.icon className="w-5 h-5 text-foreground" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground">
                  {category.title}
                </h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-lg bg-secondary/50 border border-border text-sm text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all cursor-default"
                  >
                    {skill}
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
