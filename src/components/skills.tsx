import { skillGroups } from "@/data/portfolio"
import { Section } from "@/components/section"
import { cn } from "@/lib/utils"

export function Skills() {
  return (
    <Section
      id="skills"
      label="Capabilities"
      title="Tools, protocols and process"
      intro="From schematic capture through DFM-checked production files, with the firmware to bring the board up."
    >
      <div className="grid gap-px overflow-hidden rounded-lg border border-border-subtle bg-border-subtle sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <div
            key={group.title}
            // Five groups into a 3-col grid leaves a hole; the last one fills it.
            className={cn(
              "bg-surface p-6",
              i === skillGroups.length - 1 && "sm:col-span-2 lg:col-span-2",
            )}
          >
            <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-signal">
              {group.title}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded border border-border-subtle bg-surface-2 px-2.5 py-1 text-sm text-fg-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
