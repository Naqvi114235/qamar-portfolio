import type { ReactNode } from "react"
import { useReveal } from "@/hooks/use-reveal"
import { cn } from "@/lib/utils"

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-8 bg-signal/60" aria-hidden="true" />
      <span className="label-mono">{children}</span>
    </div>
  )
}

export function Section({
  id,
  label,
  title,
  intro,
  children,
  className,
}: {
  id: string
  label: string
  title: string
  intro?: string
  children: ReactNode
  className?: string
}) {
  const { ref, shown } = useReveal<HTMLElement>()

  return (
    <section
      id={id}
      ref={ref}
      className={cn(
        "scroll-mt-20 border-t border-border-subtle py-20 transition-all duration-700 ease-out sm:py-28",
        shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionLabel>{label}</SectionLabel>
        <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
          {title}
        </h2>
        {intro && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-fg-muted">{intro}</p>
        )}
        <div className="mt-12">{children}</div>
      </div>
    </section>
  )
}
