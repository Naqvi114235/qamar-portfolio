/**
 * Guards against a silent Tailwind v4 footgun: naming a theme color after a
 * built-in font-size (base, sm, lg, xl, ...) turns `text-<name>` into a COLOR
 * utility. `text-base` then paints text with the page background and the copy
 * vanishes — with no build error.
 *
 * Run after `vite build`. Fails if any font-size utility compiled to a color.
 */
import { readFileSync, readdirSync } from "node:fs"
import { join } from "node:path"

const SIZES = ["xs", "sm", "base", "lg", "xl", "2xl", "3xl", "4xl", "5xl", "6xl", "7xl"]
const dir = "dist/assets"

const css = readdirSync(dir)
  .filter((f) => f.endsWith(".css"))
  .map((f) => readFileSync(join(dir, f), "utf8"))
  .join("\n")

if (!css) {
  console.error("check-tokens: no CSS found in dist/assets — run `vite build` first.")
  process.exit(1)
}

const broken = SIZES.filter((size) => {
  const rule = new RegExp(`\\.text-${size.replace(/(\W)/g, "\\$1")}\\{([^}]*)\\}`)
  const match = css.match(rule)
  return match && /(^|;)color:/.test(match[1])
})

if (broken.length) {
  console.error(
    `check-tokens: these font-size utilities compiled to colors: ${broken
      .map((s) => `text-${s}`)
      .join(", ")}\n` +
      `Rename the matching --color-* theme token in src/index.css.`,
  )
  process.exit(1)
}

console.log(`check-tokens: ok (${SIZES.length} font-size utilities are still font-sizes)`)
