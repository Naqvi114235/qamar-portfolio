import { useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { projects, type Project } from "@/data/portfolio"
import { Section } from "@/components/section"
import { useReveal } from "@/hooks/use-reveal"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

function BoardFrame({
  src,
  alt,
  className,
}: {
  src: string
  alt: string
  className?: string
}) {
  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-md bg-surface-2",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="trace-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_75%_75%_at_50%_50%,black,transparent)]"
      />
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="relative max-h-full w-auto max-w-[88%] object-contain drop-shadow-[0_18px_40px_rgba(0,0,0,0.55)] transition-transform duration-500 ease-out group-hover:scale-[1.035]"
      />
    </div>
  )
}

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project
  index: number
  onOpen: () => void
}) {
  const { ref, shown } = useReveal<HTMLDivElement>()

  return (
    <div
      ref={ref}
      style={{ transitionDelay: shown ? `${Math.min(index, 5) * 60}ms` : "0ms" }}
      className={cn(
        "transition-all duration-500 ease-out",
        shown ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0",
      )}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`${project.title} — view details`}
        className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-lg border border-border-subtle bg-surface text-left transition-colors duration-300 hover:border-signal/40"
      >
        <BoardFrame
          src={project.image}
          alt={`${project.title} — PCB render`}
          className="h-56 shrink-0 sm:h-64"
        />

        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-lg font-semibold leading-snug text-fg transition-colors group-hover:text-signal">
            {project.title}
          </h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-fg-muted">
            {project.tagline}
          </p>

          <ul className="mt-5 flex flex-wrap gap-1.5">
            {project.tags.slice(0, 4).map((tag) => (
              <li
                key={tag}
                className="rounded border border-border-subtle bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-fg-dim"
              >
                {tag}
              </li>
            ))}
          </ul>

          <span className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-signal">
            Read the breakdown
            <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </button>
    </div>
  )
}

function DetailBlock({ label, children }: { label: string; children: string }) {
  return (
    <div>
      <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-signal">{label}</h4>
      <p className="mt-2 text-sm leading-relaxed text-fg-muted">{children}</p>
    </div>
  )
}

export function Projects() {
  const [active, setActive] = useState<Project | null>(null)

  return (
    <>
      <Section
        id="work"
        label="Selected work"
        title="Boards designed, built and brought up"
        intro="Eleven projects spanning wearables, industrial motion control, lab automation and safety-critical engine electronics."
      >
        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={i}
              onOpen={() => setActive(project)}
            />
          ))}
        </div>
      </Section>

      <Dialog open={active !== null} onOpenChange={(open) => !open && setActive(null)}>
        <DialogContent className="max-h-[90vh] gap-0 overflow-y-auto border-border-strong bg-surface p-0 sm:max-w-3xl">
          {active && (
            <>
              <BoardFrame
                src={active.image}
                alt={`${active.title} — PCB render`}
                className="h-64 rounded-b-none sm:h-80"
              />

              <div className="p-6 sm:p-8">
                <DialogHeader className="space-y-3 text-left">
                  <DialogTitle className="text-2xl leading-snug font-semibold tracking-tight text-fg">
                    {active.title}
                  </DialogTitle>
                  <DialogDescription className="text-sm leading-relaxed text-fg-muted">
                    {active.tagline}
                  </DialogDescription>
                </DialogHeader>

                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {active.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded border border-border-subtle bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-fg-dim"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 space-y-6">
                  <DetailBlock label="What">{active.what}</DetailBlock>
                  <DetailBlock label="How">{active.how}</DetailBlock>
                  <DetailBlock label="Result">{active.result}</DetailBlock>
                </div>

                {active.imageAlt && (
                  <figure className="mt-8">
                    <BoardFrame
                      src={active.imageAlt}
                      alt={`${active.title} — ${active.imageAltCaption ?? "additional view"}`}
                      className="h-64 border border-border-subtle"
                    />
                    <figcaption className="mt-2 font-mono text-[11px] uppercase tracking-[0.15em] text-fg-dim">
                      {active.imageAltCaption}
                    </figcaption>
                  </figure>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
