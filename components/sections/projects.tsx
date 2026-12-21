"use client"

import { ArrowUpRight, ExternalLink } from "lucide-react"
import { useEffect, useState } from "react"
import { useLanguage } from "@/components/language-provider"
import { SectionHeading } from "@/components/sections/section-heading"
import { Button } from "@/components/ui/button"

export function Projects() {
  const { t } = useLanguage()
  const [selectedProject, setSelectedProject] = useState<(typeof t.projects.items)[number] | null>(null)

  useEffect(() => {
    if (!selectedProject) return

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    return () => {
      document.body.style.overflow = originalOverflow
    }
  }, [selectedProject])

  const openExternalLink = (url: string) => {
    if (!url) return
    window.open(url, "_blank", "noopener,noreferrer")
  }

  return (
    <section id="projects" className="scroll-mt-24 border-t border-border py-16">
      <SectionHeading>{t.projects.heading}</SectionHeading>
      <ul className="space-y-2">
        {t.projects.items.map((project) => (
          <li key={project.title}>
            <button
              type="button"
              onClick={() => setSelectedProject(project)}
              className="group -mx-4 w-full rounded-lg px-4 py-5 text-left transition-colors hover:bg-secondary"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-6">
                <span className="font-mono text-sm text-muted-foreground sm:w-14 sm:shrink-0 sm:pt-1">
                  {project.year}
                </span>
                <div className="flex-1">
                  <h3 className="flex items-center gap-1.5 font-medium text-foreground">
                    {project.title}
                    <ArrowUpRight
                      className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground text-pretty">
                    <span dangerouslySetInnerHTML={{ __html: project.description }} />
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border bg-card px-2.5 py-0.5 font-mono text-xs text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </button>
          </li>
        ))}
      </ul>

      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-6 backdrop-blur-[2px]"
          onClick={() => setSelectedProject(null)}
          role="presentation"
        >
          <div
            className="relative max-h-[calc(100vh-3rem)] w-full max-w-[1220px] overflow-hidden rounded-[2rem] border border-border bg-card/95 shadow-[0_28px_80px_rgba(0,0,0,0.18)]"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
          >
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="absolute right-4 top-4 z-20 rounded-full border border-border bg-background/80 text-muted-foreground hover:text-foreground sm:right-6 sm:top-6"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
            >
              <span aria-hidden="true" className="text-lg leading-none">×</span>
            </Button>

            <div className="relative z-10 mx-6 flex flex-col items-start gap-4 border-b border-border py-7 sm:mx-8 sm:py-8">
              <div className="flex w-full items-center justify-center gap-4" style={{paddingLeft: "44px"}}>
                {selectedProject.hostedLink ? (
                  <Button
                    id="project-dialog-title"
                    type="button"
                    variant="ghost"
                    className="h-auto gap-2 p-0 font-sans text-3xl font-medium tracking-tight text-foreground hover:bg-transparent hover:text-accent sm:text-4xl"
                    onClick={() => openExternalLink(selectedProject.hostedLink)}
                    aria-label={`${selectedProject.title} project`}
                  >
                    {selectedProject.title}
                    <ExternalLink aria-hidden="true" />
                  </Button>
                ) : (
                  <h2 id="project-dialog-title" className="font-sans text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
                    {selectedProject.title}
                  </h2>
                )}
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  className="shrink-0 text-muted-foreground hover:bg-secondary hover:text-foreground"
                  onClick={() => openExternalLink(selectedProject.github)}
                  aria-label={`${selectedProject.title} GitHub repo`}
                >
                  <span
                    aria-hidden="true"
                    className="inline-block size-6 bg-current"
                    style={{
                      maskImage: "url(/icons/github.svg)",
                      WebkitMaskImage: "url(/icons/github.svg)",
                      maskRepeat: "no-repeat",
                      WebkitMaskRepeat: "no-repeat",
                      maskSize: "contain",
                      WebkitMaskSize: "contain",
                      maskPosition: "center",
                      WebkitMaskPosition: "center",
                    }}
                  />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2 w-full items-center justify-center">
                {selectedProject.tags.map((tag) => (
                  <span key={`${selectedProject.title}-${tag}`} className="rounded-full border border-border bg-secondary px-3 py-1 font-mono text-xs text-muted-foreground">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative max-h-[calc(100vh-13rem)] overflow-y-auto bg-muted/40 px-8 pb-12 sm:px-16 sm:pb-16" style={{ paddingTop: "calc(var(--spacing) * 8)" }}>
              <div className="relative mx-auto">
                <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                  <span dangerouslySetInnerHTML={{ __html: selectedProject.detailedDescription }} />
                </p>
              </div>

              <div className="relative mx-auto mt-20">
                <ul className="flex flex-col gap-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {selectedProject.highlights.map((highlight) => (
                    <li key={`${selectedProject.title}-${highlight}`} className="flex items-start gap-3">
                      <span className="mt-3 size-2 shrink-0 rounded-full bg-foreground/70" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
