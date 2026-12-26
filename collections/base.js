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
// Each editorial family has a distinct masthead and spacing rhythm.
const structures = [
  "article{border-radius:16px}.kit-brand:before{border-radius:7px;transform:rotate(-6deg)}",
  "article{border-radius:3px;border-block-start:5px solid var(--tone)}.kit-brand{font-family:Georgia,serif;font-size:19px}.kit-brand:before{border-radius:50%}",
  "article{border-radius:4px}.kit-brand{letter-spacing:.07em;text-transform:uppercase}.kit-brand:before{clip-path:polygon(25% 0,100% 0,100% 75%,75% 100%,0 100%,0 25%)}",
  "article{border-radius:20px}.kit-brand:before{border-radius:50% 50% 50% 12%}article button{border-radius:20px}",
  "article{border-radius:0;border:1px solid var(--tone)}.kit-brand{font-family:Georgia,serif;font-size:18px}.kit-brand:before{border-radius:50% 50% 0 0}",
  "article{border-radius:6px}.kit-brand{font-family:ui-monospace,monospace;border-bottom-style:dashed}.kit-brand:before{border-radius:3px}",
]
function finish(project, html) {
  const initials = project
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
  return [
    "article{--rule:color-mix(in srgb,currentColor 18%,transparent);box-shadow:0 10px 28px #15223a12,0 1px 3px #15223a18;gap:18px;font-size:15px;line-height:1.55}",
    '.kit-brand{display:flex;align-items:center;gap:11px;font-size:15px;letter-spacing:-.015em;border-block-end:1px solid var(--rule);padding-block-end:14px}.kit-brand:before{content:"' +
      initials +
      '";display:grid;place-items:center;flex:none;width:34px;height:34px;font:750 13px/1 system-ui;letter-spacing:0;background:var(--ink);color:white}',
    "article h2{letter-spacing:-.03em}article small{font-size:13px}article :focus-visible{outline-offset:3px}article :is(button,input:not([type=checkbox],[type=radio]),select){min-height:44px}article button{font-weight:650}article button:not([aria-pressed=false]):not([aria-current=false]){border-color:color-mix(in srgb,currentColor 45%,transparent);box-shadow:0 2px 3px #11132a1a}article output{font-variant-numeric:tabular-nums}",
    html.includes("<summary")
      ? 'article details{border:1px solid var(--rule);padding:0 14px 12px}article details:not([open]){padding-bottom:0}article summary{list-style:none;padding:11px 22px 11px 0;position:relative}article summary::-webkit-details-marker{display:none}article summary:after{content:"";position:absolute;right:4px;top:17px;width:7px;height:7px;border:solid currentColor;border-width:0 2px 2px 0;transform:rotate(45deg)}article details[open]>summary:after{transform:rotate(225deg)}article details[open]>summary{border-bottom:1px solid var(--rule)}'
      : "",
    html.includes("kit-pane")
      ? ".kit-pane{border:1px solid var(--rule)}a.kit-pane:hover{outline:2px solid var(--tone)}"
      : "",
    html.includes("<input") || html.includes("<select")
      ? "article label{gap:7px}article input[type=range]{padding-inline:0;width:100%}article :is(input,textarea,select):focus{box-shadow:0 0 0 3px var(--wash)}"
      : "",
    "@container(max-width:365px){article h1{font-size:clamp(23px,7cqw,29px)}article h2{font-size:21px}.kit-brand{padding-bottom:11px}article .kit-grid{gap:10px}}",
  ]
    .filter(Boolean)
    .join("\n")
}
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
        css,
        finish(project, html),
        structures[n],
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
          '<article><div class="kit-label kit-brand">' +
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
