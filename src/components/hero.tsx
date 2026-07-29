import { ArrowDown, MessageCircle, Phone } from "lucide-react"
import { profile, stats } from "@/data/portfolio"
import { SectionLabel } from "@/components/section"

export function Hero() {
  const [whatsapp, phone] = profile.phones

  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Trace grid, faded out toward the edges so it never fights the text. */}
      <div
        aria-hidden="true"
        className="trace-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-signal/10 blur-[120px]"
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionLabel>Available for hire</SectionLabel>

        <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight text-fg sm:text-6xl lg:text-7xl">
          {profile.name}
        </h1>

        <p className="mt-5 font-mono text-sm text-signal sm:text-base">
          {profile.role}
        </p>

        <p className="mt-8 max-w-2xl text-base leading-relaxed text-fg-muted sm:text-lg">
          {profile.intro}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href={whatsapp.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-md bg-signal px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-signal-dim"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Message on WhatsApp
          </a>
          <a
            href={phone.href}
            className="inline-flex h-12 items-center gap-2 rounded-md border border-border-strong px-6 text-sm font-medium text-fg transition-colors hover:border-signal/50 hover:text-signal"
          >
            <Phone className="size-4" aria-hidden="true" />
            {phone.number}
          </a>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border-subtle bg-border-subtle lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-surface px-5 py-6">
              <dt className="text-xs uppercase tracking-wider text-fg-dim">{s.label}</dt>
              <dd className="mt-2 font-mono text-2xl font-medium tabular-nums text-fg sm:text-3xl">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>

        <a
          href="#work"
          className="mt-14 inline-flex items-center gap-2 text-sm text-fg-dim transition-colors hover:text-signal"
        >
          <ArrowDown className="size-4 animate-bounce" aria-hidden="true" />
          See the boards
        </a>
      </div>
    </section>
  )
}
