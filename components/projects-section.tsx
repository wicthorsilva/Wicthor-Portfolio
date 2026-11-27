"use client"

import { useState } from "react"
import { Check, Images, Layers, Sparkles } from "lucide-react"
import { projects, type Project } from "@/lib/projects"
import { ProjectGallery } from "@/components/project-gallery"

function OrionPreview() {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--glow)_0%,_transparent_60%)] p-5 flex flex-col justify-end gap-3 font-mono text-xs">
      <div className="flex items-center gap-2 text-muted-foreground mb-auto">
        <Sparkles className="w-4 h-4 text-primary" />
        orion · core-api
      </div>
      <div className="self-end max-w-[80%] rounded-xl rounded-br-sm bg-primary/15 border border-primary/30 px-3 py-2 text-foreground">
        Marca reunião com o fornecedor amanhã às 15h e me lembra 30 min antes.
      </div>
      <div className="self-start flex flex-wrap gap-1.5">
        <span className="px-2 py-0.5 rounded bg-secondary/70 border border-border text-muted-foreground">
          → calendar.createEvent
        </span>
        <span className="px-2 py-0.5 rounded bg-secondary/70 border border-border text-muted-foreground">
          → reminders.create
        </span>
      </div>
      <div className="self-start max-w-[85%] rounded-xl rounded-bl-sm bg-card border border-border px-3 py-2 text-muted-foreground">
        Pronto: reunião criada para amanhã, 15:00–16:00, e lembrete às 14:30.
        <span className="inline-block w-1.5 h-3.5 ml-1 align-middle bg-primary animate-pulse" />
      </div>
    </div>
  )
}

function FeaturedCard({ project, onOpen }: { project: Project; onOpen: (p: Project, i: number) => void }) {
  const cover = project.images?.[0]

  return (
    <article className="group relative rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 flex flex-col overflow-hidden">
      <div className="relative aspect-[16/9] border-b border-border bg-secondary/30 overflow-hidden">
        {cover ? (
          <button
            type="button"
            onClick={() => onOpen(project, 0)}
            className="absolute inset-0 w-full h-full cursor-zoom-in"
            aria-label={`Ver telas do ${project.title}`}
          >
            <img
              src={cover.src}
              alt={`${project.title}: ${cover.caption}`}
              loading="lazy"
              className="w-full h-full object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background/85 border border-border text-xs text-foreground backdrop-blur">
              <Images className="w-3.5 h-3.5 text-primary" />
              {project.images!.length} telas
            </span>
          </button>
        ) : (
          <OrionPreview />
        )}
      </div>

      <div className="relative p-6 flex flex-col flex-grow">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
            {project.type}
          </span>
          {project.status && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/50 border border-border text-xs text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              {project.status}
            </span>
          )}
        </div>

        <h3 className="text-2xl font-bold text-foreground mb-3">{project.title}</h3>

        <p className="text-muted-foreground text-sm leading-relaxed mb-5">{project.description}</p>

        {project.highlights && (
          <ul className="space-y-2 mb-6">
            {project.highlights.map((item) => (
              <li key={item} className="flex gap-2 text-sm text-muted-foreground">
                <Check className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-wrap gap-2 mt-auto">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 rounded-md bg-secondary/50 border border-border text-xs text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}

export function ProjectsSection() {
  const [gallery, setGallery] = useState<{ project: Project; index: number } | null>(null)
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
            Sistemas em uso por empresas reais e produtos próprios. Clique nas imagens para ver as telas.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-16">
          {featuredProjects.map((project) => (
            <FeaturedCard
              key={project.slug}
              project={project}
              onOpen={(p, index) => setGallery({ project: p, index })}
            />
          ))}
        </div>

        <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
          <Layers className="w-5 h-5 text-primary" />
          Outros projetos
        </h3>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {otherProjects.map((project) => (
            <div
              key={project.slug}
              className="group p-5 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300 flex flex-col"
            >
              <span className="text-xs text-primary font-medium mb-3">{project.type}</span>
              <h4 className="text-lg font-semibold text-foreground mb-2">{project.title}</h4>
              <p className="text-sm text-muted-foreground mb-4 flex-grow">{project.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.slice(0, 4).map((tech) => (
                  <span key={tech} className="px-2 py-0.5 rounded text-xs text-muted-foreground bg-secondary/30">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <ProjectGallery
        project={gallery?.project ?? null}
        startIndex={gallery?.index ?? 0}
        onClose={() => setGallery(null)}
      />
    </section>
  )
}
