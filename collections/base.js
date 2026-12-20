// Trusted editorial data only. Each family supplies six real use cases per topic.
// Output is standalone markup, CSS and optional local behavior, with no runtime factory.
const themes = [
  ["#2546a5", "#e5edfc", "#b7cbff", "system-ui"],
  ["#166354", "#e1f3eb", "#89e0cf", "Georgia,serif"],
  ["#893c19", "#fcf0e2", "#ffbc93", "system-ui"],
  ["#6233a5", "#f3ecfd", "#d7baff", "system-ui"],
  ["#8b244a", "#fce9ec", "#ffaec6", "Georgia,serif"],
  ["#2b4255", "#e6eef1", "#acd9ed", "ui-monospace,monospace"],
]
export const rows = (text) =>
  text
    .trim()
    .split("\n")
    .map((line) => line.trim().split("|"))
export const join = (items, render) => items.map(render).join("")
export const slug = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
export const details = (title, body) =>
  "<details><summary>" + title + "</summary>" + body + "</details>"
export const button = (name, attrs = "") =>
  '<button type="button" ' + attrs + ">" + name + "</button>"
export const select = (title, items) =>
  "<label>" +
  title +
  "<select>" +
  join(items, (item) => "<option>" + item + "</option>") +
  "</select></label>"
export const out = (value = "") =>
  '<output aria-live="polite">' + value + "</output>"
export const total = (n) => "€" + n
export const item = (name, description, html, css = "", js = "") => ({
  name,
  description,
  html,
  css,
  js,
})
export const switcher = (options, answers, attr = "aria-pressed") => ({
  html:
    '<div class="kit-flow">' +
    join(options, (v, i) =>
      button(
        v,
        attr +
          '="' +
          (i === 0 ? (attr === "aria-current" ? "page" : "true") : "false") +
          '"',
      ),
    ) +
    "</div>" +
    out(answers[0]),
  js:
    "const answers=" +
    JSON.stringify(answers) +
    '\nconst buttons=document.querySelectorAll("button")\nbuttons.forEach((b,i)=>b.onclick=()=>{\n for(const el of buttons) el.setAttribute("' +
    attr +
    '",el===b?"' +
    (attr === "aria-current" ? "page" : "true") +
    '":"false")\n document.querySelector("output").value=answers[i]\n})',
})
const structures = [
  "",
  "article{border-top:5px solid var(--tone);border-radius:0}",
  "article{border-inline-start:5px solid var(--tone)}.kit-label{letter-spacing:.14em;text-transform:uppercase}",
  "article{box-shadow:0 6px 0 var(--wash);border-radius:20px}",
  "article{border:1px solid var(--tone);border-radius:0}.kit-label{text-transform:uppercase;letter-spacing:.12em}",
  "article{border-radius:3px}.kit-label{border-bottom:1px dashed;padding-bottom:8px}",
]
export function collection(category, topic, title, briefs, build) {
  return briefs.flatMap(([project, ...fields], n) => {
    const [tone, wash, night, font] = themes[n]
    const context = build(project, fields, n)
    if (context.length !== 5) throw Error(topic + " missing pattern")
    return context.map(({ name, description, html, css, js }) => {
      const id = topic + "-" + slug(project) + "-" + slug(name)
      const style = [
        `article{--ink:${tone};--tone-day:${tone};--tone-night:${night};--tone:var(--tone-day);--wash:${wash};display:grid;align-content:start;gap:14px;width:min(94%,690px);padding:clamp(15px,4vw,32px);font:500 14px/1.5 system-ui;color:#192034;background:white;border-radius:12px;overflow-wrap:anywhere;container-type:inline-size}`,
        `@supports (color:light-dark(white,black)){article{--tone:light-dark(var(--tone-day),var(--tone-night));--wash:light-dark(${wash},#292d41)}}`,
        "article *{min-width:0}article [hidden]{display:none!important}",
        ".kit-label{color:var(--tone);font:700 12px/1.4 system-ui}",
        "h1,h2,h3,p,ul,ol,figure{margin:0}h1,h2,h3{font-family:" +
          font +
          ";line-height:1.13;text-wrap:balance}h1{font-size:clamp(28px,7cqw,60px)}h2{font-size:clamp(20px,4.6cqw,32px)}h3{font-size:17px}small{font-size:12px}ul,ol{padding-inline-start:20px}",
        html.includes("<details")
          ? "summary{font-weight:650;cursor:pointer}details{padding:10px 12px;background:var(--wash);border-radius:7px}details[open] summary{margin-bottom:8px}"
          : "",
        ".kit-flow{display:flex;align-items:center;flex-wrap:wrap;gap:8px}.kit-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr));gap:12px}.kit-stack{display:grid;gap:10px}.kit-pane{background:var(--wash);padding:14px;border-radius:8px}",
        html.includes("<button")
          ? "button{background:var(--ink);color:white;min-height:40px;border:1px solid transparent;border-radius:6px;padding:8px 13px;font:650 14px/1.3 system-ui;cursor:pointer;overflow-wrap:anywhere}button:hover{filter:brightness(.91)}button:is([aria-pressed=true],[aria-current=page]){text-decoration:underline;text-underline-offset:4px}button:is([aria-pressed=false],[aria-current=false]){border-color:var(--tone);color:var(--tone);background:transparent}button:disabled{opacity:.55;cursor:default}"
          : "",
        "a{color:var(--tone);text-underline-offset:4px}output{display:block;color:var(--tone);font-weight:650}output:empty{display:none}",
        /<(input|textarea|select)/.test(html)
          ? "label{display:grid;gap:5px;font-weight:600}input,select,textarea{font:inherit;color:inherit;accent-color:var(--ink);background:white;min-height:38px;border:1px solid #6b7187;border-radius:6px;padding:7px;max-width:100%}input:is([type=checkbox],[type=radio]){width:18px;min-height:18px;margin:0}fieldset{display:grid;gap:8px;border:0;margin:0;padding:0}legend{padding:0 0 7px;font-weight:bold}"
          : "",
        structures[n],
        css,
      ]
        .filter(Boolean)
        .join("\n")
      return {
        id,
        title: project + " · " + name,
        category,
        intent: title,
        color: wash,
        description,
        timing: js ? "Local interaction" : "Static",
        engine: "",
        topic,
        group: name,
        project,
        html:
          '<article><div class="kit-label">' +
          project +
          "</div>" +
          html +
          "</article>",
        css: style,
        js,
      }
    })
  })
}
