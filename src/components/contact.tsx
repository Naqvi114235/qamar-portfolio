import { MessageCircle, Phone } from "lucide-react"
import { profile } from "@/data/portfolio"
import { Section } from "@/components/section"

export function Contact() {
  return (
    <Section
      id="contact"
      label="Contact"
      title="Open to embedded and PCB design roles"
      intro="Fastest response is on WhatsApp. Happy to walk through schematics, layouts or bring-up notes for any of the projects above."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {profile.phones.map((p, i) => {
          const Icon = i === 0 ? MessageCircle : Phone
          return (
            <a
              key={p.number}
              href={p.href}
              {...(p.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
              className="group flex items-center gap-4 rounded-lg border border-border-subtle bg-surface p-6 transition-colors hover:border-signal/40"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-md border border-border-subtle bg-surface-2 text-signal transition-colors group-hover:border-signal/40">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">
                  {p.label}
                </span>
                <span className="mt-1 block font-mono text-base tabular-nums text-fg transition-colors group-hover:text-signal">
                  {p.number}
                </span>
              </span>
            </a>
          )
        })}
      </div>
    </Section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-border-subtle py-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 text-sm text-fg-dim sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="font-mono text-xs">{profile.role}</p>
      </div>
    </footer>
  )
}
