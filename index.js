import originals from "./recipes.json" with { type: "json" }
import { navigation } from "./collections/navigation.js"
import { forms } from "./collections/forms.js"
import { dashboards } from "./collections/dashboards.js"
import { commerce } from "./collections/commerce.js"
import { landing } from "./collections/landing.js"
export const recipes = [
  ...originals,
  ...navigation,
  ...forms,
  ...dashboards,
  ...commerce,
  ...landing,
]
const byId = new Map(recipes.map((r) => [r.id, r]))

// A srcdoc frame inherits its host's base URL. Resolve hash links in the
// frame instead. Standalone pages and the inline HTML snippets stay native.
const frameBase = `<script>
if (location.href === "about:srcdoc") {
  const base = document.createElement("base")
  base.href = "about:srcdoc"
  document.head.append(base)
}
</script>
`

// Trusted library sources only. No user markup enters the document.
export function documentFor(id, { still = false, dark = false } = {}) {
  const r = byId.get(id)
  if (!r) throw new RangeError("Unknown example " + id)
  const ink = ["#12152b", "#1c1729", "#162821"].includes(r.color)
    ? "#fff"
    : "#171825"
  return `<!doctype html>
<html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${r.title}</title>
${r.project && r.html.includes('href="#') ? frameBase : ""}<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;flex-direction:column;background:${r.color};color:${ink};font:16px system-ui}
button,select{font:inherit}
button,summary{cursor:pointer}
:focus-visible{outline:3px solid #1857ef;outline-offset:3px;box-shadow:0 0 0 3px white}
${r.css}
${dark ? "html{background:#121528}body{filter:invert(1) hue-rotate(180deg)}" : ""}
@media ${still ? "all" : "(prefers-reduced-motion: reduce)"}{
 *,*::before,*::after{animation:none!important;transition:none!important}
}
</style>
<body>
${r.html}
${r.js && !(still && (r.category === "Motion" || r.id === "spot")) ? '<script type="module">\n' + r.js + "\n</script>" : ""}
</body></html>`
}
