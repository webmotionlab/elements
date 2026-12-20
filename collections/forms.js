import {
  rows,
  join,
  collection,
  item,
  button,
  out,
  select,
  slug,
} from "./base.js"
const profiles = rows(`
Writer bio|Pen name|Ola Hill|Essays|Poetry|Fiction|Favorite subjects|140
Maker card|Studio name|Bend Works|Clay|Print|Wood|Studio description|180
Band page|Stage name|Soft Relay|Jazz|Folk|Indie|About the band|220
Team page|Group name|Design Ops|Product|Research|Systems|Team focus|100
Event listing|Event title|Open Streets|Music|Food|Talks|Short introduction|160
Reading list|List title|Winter picks|Travel|Art|Science|Reading notes|240`)
const booking = rows(`
Pottery class|Seats|4|Wheel|Hand building|Glazing|Tools needed|22
Photo walk|Guests|8|Sunrise|Midday|Sunset|Camera notes|12
Rehearsal room|Hours|6|Studio A|Studio B|Studio C|Equipment|15
Kayak rental|Kayaks|5|Lake|River|Canal|Pickup notes|30
Market stand|Tables|3|Courtyard|Arcade|Hall|Power needs|48
Day office|Desks|10|Quiet|Shared|Window|Access notes|18`)
const settings = rows(`
Reading preferences|Reading time|20|Essays|News|Reviews|Saved topics|60
Studio alerts|Daily limit|4|Mentions|Comments|Approvals|Muted phrases|12
Field journal|Weekly entries|3|Photos|Weather|Routes|Journal prompt|7
Radio planner|Tracks per set|8|Requests|New music|Archive|Set title|24
Library digest|Books per email|6|Staff picks|New books|Classics|Favorite authors|15
Learning goals|Weekly hours|5|Listening|Writing|Speaking|Practice notes|20`)
const briefs = rows(`
Print brief|Poster title|Solstice|A4|A3|A2|Paper and ink|120
Design handoff|Feature name|Trip planner|Wireframe|Prototype|Final files|Acceptance notes|180
Workshop outline|Session title|Street type|Talk|Demo|Practice|Learning goals|200
Editorial pitch|Headline|Night ferry|Column|Interview|Report|Pitch summary|280
Exhibit label|Object title|Folded bowl|Ceramic|Glass|Metal|Object history|160
Release note|Change title|Compact view|Feature|Fix|Update|What changed|220`)
const input = (label, placeholder, attrs = "") =>
  "<label>" +
  label +
  "<input " +
  attrs +
  ' placeholder="' +
  placeholder +
  '"></label>'
const text = (label, n) =>
  "<label>" +
  label +
  '<textarea rows="3" maxlength="' +
  n +
  '"></textarea></label>'
const choices = (legend, items, many = false) =>
  "<fieldset><legend>" +
  legend +
  "</legend>" +
  join(
    items,
    (s, i) =>
      '<label class="kit-flow"><input type="' +
      (many ? "checkbox" : "radio") +
      '" name="' +
      slug(legend) +
      '" value="' +
      slug(s) +
      '" ' +
      (i === 0 ? "checked" : "") +
      ">" +
      s +
      "</label>",
  ) +
  "</fieldset>"
const onField =
  'const field=document.querySelector("input"),note=document.querySelector("output")\n'
const range = (title, max, n) =>
  "<label>" +
  title +
  '<input type="range" min="1" max="' +
  max +
  '" value="' +
  n +
  '"></label>'
const number = (title, max, n) =>
  input(title, n, 'type="number" min="1" max="' + max + '" value="' + n + '"')
const count =
  'const field=document.querySelector("textarea"),note=document.querySelector("output")\nfield.oninput=()=>note.value=(field.maxLength-field.value.length)+" characters left"'
const summary =
  'const fields=[...document.querySelectorAll("input,textarea,select")]\nconst update=()=>document.querySelector("output").value=fields.map(f=>f.value.trim()||"—").join(" · ")\nfor(const f of fields)f.oninput=update\nupdate()'
const multi =
  'const choices=[...document.querySelectorAll("input")]\nfor(const el of choices)el.onchange=()=>{const picked=choices.filter(x=>x.checked).map(x=>x.parentElement.textContent.trim());document.querySelector("output").value=picked.join(" · ")||"Nothing selected"}'
const pane = "output{background:var(--wash);padding:12px;border-radius:6px}"
function build(kind) {
  return (project, [label, sample, a, b, c, notes, max], i) => {
    const opts = [a, b, c],
      limit = Number(max)
    const summaryBox =
      '<div class="kit-grid">' +
      input(label, sample, 'maxlength="55"') +
      select("Category", opts) +
      "</div>" +
      text(notes, max) +
      out()
    switch (kind) {
      case "profile":
        return [
          item(
            "Live identity",
            "Preview a display name as you type.",
            input(label, sample, 'maxlength="40"') +
              '<div class="kit-flow"><strong aria-hidden="true">' +
              sample[0] +
              "</strong>" +
              out(sample) +
              "</div>",
            "strong{display:grid;place-items:center;background:var(--ink);color:white;border-radius:50%;width:48px;height:48px;font-size:22px}",
            onField +
              'field.oninput=()=>{const name=field.value.trim()||field.placeholder;note.value=name;document.querySelector("strong").textContent=Array.from(name)[0].toUpperCase()}',
          ),
          item(
            "Character budget",
            "Write a description with a native character limit.",
            text(notes, max) + out(max + " characters left"),
            "output{text-align:end;font:13px monospace}",
            count,
          ),
          item(
            "Public path",
            "Turn a name into a readable URL segment locally.",
            input(label, sample, 'maxlength="50"') +
              out("/" + slug(project) + "/" + slug(sample)),
            pane + "output{font-family:monospace}",
            onField +
              'field.oninput=()=>{const path=(field.value.trim()||field.placeholder).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");note.value=path?"/' +
              slug(project) +
              '/" +path:"Use Latin letters or digits"}',
          ),
          item(
            "Interest chips",
            "Toggle several topics and review the selection.",
            choices("Interests", opts, true) + out(a),
            "fieldset{display:flex;flex-wrap:wrap}label{background:var(--wash);padding:9px 14px;border-radius:22px}",
            multi,
          ),
          item(
            "Profile preview",
            "Combine title, category and description in a local proof.",
            summaryBox,
            pane,
            summary,
          ),
        ]
      case "booking":
        return [
          item(
            "Cost estimate",
            "Adjust quantity to preview the cost at €" + max + " per unit.",
            range(label, sample, 1) + out("€" + max),
            pane + "output{font-size:30px}",
            onField +
              'field.oninput=()=>note.value=field.value+" × €' +
              max +
              ' = €"+field.value*' +
              max,
          ),
          item(
            "Session options",
            "Choose a session and compare its alternatives.",
            choices("Choose an option", opts) + out(a),
            "label{padding:10px;border:1px solid var(--tone);border-radius:8px}label:has(:checked){background:var(--wash)}",
            multi,
          ),
          item(
            "Availability",
            "Check a requested quantity against the remaining capacity.",
            number(label, sample, 1) + out("Up to " + sample + " available"),
            pane,
            onField +
              'field.required=true\nfield.oninput=()=>{const ok=field.checkValidity();field.setAttribute("aria-invalid",!ok);note.value=ok?(field.max-field.value)+" remaining":"Choose 1 to "+field.max+" in whole units"}',
          ),
          item(
            "Date and slot",
            "Review a date and session without making a reservation.",
            '<div class="kit-grid">' +
              input("Preferred date", "", "type=date") +
              select("Session", opts) +
              "</div>" +
              out(),
            pane,
            summary,
          ),
          item(
            "Request preview",
            "Combine session details with a short note for a dry run.",
            '<div class="kit-grid">' +
              select("Option", opts) +
              number(label, sample, 1) +
              "</div>" +
              text(notes, 100) +
              out(),
            pane,
            summary,
          ),
        ]
      case "settings":
        return [
          item(
            "Target slider",
            "Adjust a personal target and see how it compares with the limit.",
            range(label, max, sample) +
              '<progress aria-label="Target" max="' +
              max +
              '" value="' +
              sample +
              '"></progress>' +
              out(sample + " of " + max),
            "progress{width:100%;accent-color:var(--ink)}",
            onField +
              'field.oninput=()=>{document.querySelector("progress").value=field.value;note.value=field.value+" of "+field.max}',
          ),
          item(
            "Topic switches",
            "Choose multiple preferences and review them together.",
            choices("Include", opts, true) + out(a),
            "label{padding:10px 0;border-bottom:1px solid var(--tone);justify-content:space-between}input{order:1}",
            multi,
          ),
          item(
            "Optional notes",
            "Show and enable an optional field only when requested.",
            '<div class="kit-pane"><label class="kit-flow"><input type="checkbox"> Add ' +
              notes.toLowerCase() +
              "</label><p>" +
              [
                "Keep track of subjects you want to revisit.",
                "Skip alerts containing these words or phrases.",
                "Give your next entry a starting question.",
                "Name this set for your next broadcast.",
                "Prioritize books by the writers you follow.",
                "Write a reminder for your next session.",
              ][i] +
              "</p></div><div hidden>" +
              text(notes, 140).replace(
                "<textarea",
                '<textarea disabled aria-describedby="remaining"',
              ) +
              '<small id="remaining">140 characters left</small></div>',
            "label{font-weight:bold;font-size:16px;cursor:pointer}input{width:20px;height:20px}p{margin:8px 0 0;padding-inline-start:28px}small{display:block;text-align:end;font-variant-numeric:tabular-nums}",
            'const control=document.querySelector("input"),field=document.querySelector("textarea")\nfield.disabled=true\ncontrol.onchange=()=>{field.disabled=!control.checked;field.parentElement.parentElement.hidden=field.disabled}\nfield.oninput=()=>document.querySelector("#remaining").textContent=(field.maxLength-field.value.length)+" characters left"',
          ),
          item(
            "Default mode",
            "Pick the initial topic for a future visit. This preview stays in memory.",
            select("Default topic", opts) + out("Start with " + a),
            pane,
            'const select=document.querySelector("select")\nselect.onchange=()=>document.querySelector("output").value="Start with "+select.value',
          ),
          item(
            "Reset preferences",
            "Change a topic and slider, then restore their initial values.",
            select("Focus", opts) +
              range(label, max, sample) +
              out() +
              button("Restore defaults"),
            "button{justify-self:start}",
            summary +
              '\ndocument.querySelector("button").onclick=()=>{fields[0].selectedIndex=0;fields[1].value=fields[1].defaultValue;update()}',
          ),
        ]
      default:
        return [
          item(
            "Title check",
            "Check for a meaningful title on blur and while correcting it.",
            input(label, sample, 'maxlength="70" required') +
              out("Use at least three characters."),
            "input[aria-invalid=true]{border:2px solid #bc3850}",
            onField +
              'function check(){const ok=field.value.trim().length>=3;note.value=ok?"Title ready":"Enter at least three characters.";field.setAttribute("aria-invalid",!ok)}\nfield.onblur=check\nfield.oninput=()=>{if(field.hasAttribute("aria-invalid"))check()}',
          ),
          item(
            "Choice cards",
            "Choose one format from a visual shortlist.",
            choices("Format", opts) + out(a),
            "fieldset{grid-template-columns:repeat(auto-fit,minmax(min(120px,100%),1fr))}label{background:var(--wash);padding:12px}label:has(:checked){box-shadow:inset 0 0 0 2px var(--tone)}",
            multi,
          ),
          item(
            "Brief editor",
            "Edit a short brief and see a live summary.",
            summaryBox,
            pane,
            summary,
          ),
          item(
            "Draft review",
            "Switch from editing to reading a local draft.",
            input(label, sample) +
              text(notes, max) +
              button("Review draft") +
              out(),
            pane,
            'const b=document.querySelector("button"),title=document.querySelector("input"),body=document.querySelector("textarea"),note=document.querySelector("output")\nb.onclick=()=>{const review=!title.readOnly;title.readOnly=body.readOnly=review;note.value=review?(title.value.trim()||title.placeholder)+" · "+(body.value.trim()||"No notes"):"";b.textContent=review?"Edit draft":"Review draft"}',
          ),
          item(
            "Completion checklist",
            "Track which brief fields have been filled in.",
            input(label, sample) +
              text(notes, max) +
              '<label class="kit-flow"><input type="checkbox"> Format confirmed</label><progress aria-label="Completion" max="3" value="0"></progress>' +
              out("0 of 3 ready"),
            "progress{width:100%;accent-color:var(--ink)}",
            'const fields=[...document.querySelectorAll("input,textarea")]\nfor(const field of fields)field.oninput=()=>{const n=fields.filter(f=>f.type==="checkbox"?f.checked:f.value.trim()).length;document.querySelector("progress").value=n;document.querySelector("output").value=n+" of 3 ready"}',
          ),
        ]
    }
  }
}
export const forms = [
  ...collection(
    "Forms",
    "profile-fields",
    "Profile editors",
    profiles,
    build("profile"),
  ),
  ...collection(
    "Forms",
    "booking-fields",
    "Booking forms",
    booking,
    build("booking"),
  ),
  ...collection(
    "Forms",
    "settings-fields",
    "Preferences",
    settings,
    build("settings"),
  ),
  ...collection(
    "Forms",
    "brief-fields",
    "Briefs & validation",
    briefs,
    build("briefs"),
  ),
]
