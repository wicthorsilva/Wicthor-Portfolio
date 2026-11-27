"use client"

import { useCallback, useEffect, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import type { Project } from "@/lib/projects"
import { cn } from "@/lib/utils"

type ProjectGalleryProps = {
  project: Project | null
  startIndex: number
  onClose: () => void
}

export function ProjectGallery({ project, startIndex, onClose }: ProjectGalleryProps) {
  const images = project?.images ?? []
  const [index, setIndex] = useState(startIndex)

  useEffect(() => setIndex(startIndex), [startIndex, project])

  const go = useCallback(
    (step: number) => setIndex((i) => (i + step + images.length) % images.length),
    [images.length],
  )

  useEffect(() => {
    if (!project) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1)
      if (e.key === "ArrowLeft") go(-1)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [project, go])

  const current = images[index]

  return (
    <Dialog open={!!project} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-6xl p-4 md:p-6 bg-card border-border gap-4">
        {project && current && (
          <>
            <div className="pr-8">
              <DialogTitle className="text-foreground">{project.title}</DialogTitle>
              <DialogDescription>
                {current.caption} · {index + 1} de {images.length}
              </DialogDescription>
            </div>

            <div className="relative rounded-lg overflow-hidden border border-border bg-background">
              <img
                src={current.src}
                alt={`${project.title}: ${current.caption}`}
                className="w-full max-h-[70vh] object-contain"
              />
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-background/80 border border-border text-foreground hover:border-primary/50 transition-colors"
                    aria-label="Imagem anterior"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-background/80 border border-border text-foreground hover:border-primary/50 transition-colors"
                    aria-label="Próxima imagem"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {images.map((image, i) => (
                  <button
                    key={image.src}
                    type="button"
                    onClick={() => setIndex(i)}
                    className={cn(
                      "shrink-0 w-24 aspect-video rounded-md overflow-hidden border-2 transition-all",
                      i === index ? "border-primary" : "border-transparent opacity-60 hover:opacity-100",
                    )}
                    aria-label={image.caption}
                  >
                    <img src={image.src} alt="" className="w-full h-full object-cover object-top" />
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
