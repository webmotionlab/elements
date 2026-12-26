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
Reading preferences|Reading time (minutes)|20|Essays|News|Reviews|Saved topics|60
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
  'const field=document.querySelector("textarea"),note=document.querySelector("output")\nfield.oninput=()=>{document.querySelector("progress").value=field.value.length;note.value=(field.maxLength-field.value.length)+" characters left"}'
const summary =
  'const fields=[...document.querySelectorAll("input,textarea,select")]\nconst update=()=>document.querySelector("output").value=fields.map(f=>["number","range"].includes(f.type)?f.closest("label").firstChild.textContent.trim()+": "+(f.value||"—"):f.value.trim()||(f.type==="text"&&f.placeholder)||(f.type==="date"?"Choose a date":f.closest("label").firstChild.textContent.trim()+": pending")).join(" · ")\nfor(const f of fields)f.oninput=update\nupdate()'
const multi =
  'const choices=[...document.querySelectorAll("input")]\nfor(const el of choices)el.onchange=()=>{const picked=choices.filter(x=>x.checked).map(x=>x.parentElement.textContent.trim());document.querySelector("output").value=picked.join(" · ")||"Nothing selected"}'
const pane = "output{background:var(--wash);padding:12px;border-radius:6px}"
const motifs = {
  profile: "M12 38Q21 19 36 38M31 14A7 7 0 1 1 17 14A7 7 0 1 1 31 14",
  booking: "M6 10H42V42H6ZM6 20H42M15 5V14M33 5V14M17 30L22 35L32 25",
  settings:
    "M6 12H14M24 12H42M6 34H26M36 34H42M24 12A5 5 0 1 1 14 12A5 5 0 1 1 24 12M36 34A5 5 0 1 1 26 34A5 5 0 1 1 36 34",
  briefs: "M10 5H30L39 14V43H10ZM29 6V16H38M17 24H32M17 32H27",
}
const prompts = {
  "Live identity": "Choose a display name",
  "Character budget": "Introduce yourself",
  "Interest chips": "Choose categories",
  "Public path": "Preview your public link",
  "Profile preview": "Preview your profile",
  "Cost estimate": "Estimate your total",
  "Session options": "Select a session",
  Availability: "Check capacity",
  "Date and slot": "Plan your visit",
  "Request preview": "Review your request",
  "Target slider": "Set your target",
  "Topic switches": "Choose what to include",
  "Optional notes": "Personalize your setup",
  "Default mode": "Choose a starting view",
  "Reset preferences": "Adjust your defaults",
  "Title check": "Name your draft",
  "Choice cards": "Pick a format",
  "Brief editor": "Outline your idea",
  "Draft review": "Prepare for review",
}
function build(kind) {
  return (project, [label, sample, a, b, c, notes, max], i) => {
    const opts = [a, b, c],
      limit = Number(max)
    const comparisons = {
      booking: [
        ["90 min · Beginner", "2 hours · All levels", "45 min · Bring bisque"],
        ["06:30 · Soft light", "12:00 · Street scenes", "18:30 · Long shadows"],
        ["Piano and vocal mic", "Drums and amplifiers", "Acoustic booth"],
        [
          "Still water · Easy",
          "Moving water · Experienced",
          "Guided city route",
        ],
        ["Outside · Shade", "Covered · Near entrance", "Inside · Power outlet"],
        ["No calls", "Team seating", "Natural light"],
      ],
      briefs: [
        ["210 × 297 mm", "297 × 420 mm", "420 × 594 mm"],
        ["Screen structure", "Clickable journey", "Production assets"],
        ["Explain a concept", "Show the process", "Guided exercise"],
        ["Personal point of view", "Questions and answers", "Field research"],
        ["Clay and glaze", "Blown or cast", "Fabricated or forged"],
        ["New capability", "Corrected behavior", "Existing workflow"],
      ],
    }
    const compared = comparisons[kind]?.[i].map(
      (v, j) => opts[j] + " · " + v.replace(" mm", " mm"),
    )
    const slot = [
      "Technique",
      "Time of day",
      "Studio",
      "Route",
      "Location",
      "Desk type",
    ][i]
    const summaryBox =
      '<div class="kit-grid">' +
      input(label, sample, 'maxlength="55"') +
      select(
        (kind === "briefs"
          ? [
              "Paper size",
              "Deliverable",
              "Session format",
              "Story format",
              "Material",
              "Change type",
            ]
          : ["Genre", "Craft", "Genre", "Discipline", "Event type", "Subject"])[
          i
        ],
        opts,
      ) +
      "</div>" +
      text(notes, max) +
      out()
    const caption = {
      profile: [
        "Publish a short byline for your readers.",
        "Show your work in the maker directory.",
        "Introduce your act to listeners.",
        "Help colleagues find your team.",
        "List an event for local visitors.",
        "Share a collection with readers.",
      ][i],
      booking:
        "€" +
        max +
        " per " +
        label.slice(0, -1).toLowerCase() +
        " · " +
        sample +
        " " +
        label.toLowerCase() +
        " available",
      settings: [
        "Tune your reading queue.",
        "Control which updates reach you.",
        "Organize your field observations.",
        "Plan your next broadcast.",
        "Build your next reading list.",
        "Set a pace for weekly practice.",
      ][i],
      briefs: [
        "Prepare the print specifications.",
        "Document the design for engineering.",
        "Plan the session for participants.",
        "Send an idea to your editor.",
        "Describe an object for visitors.",
        "Explain the change to your users.",
      ][i],
    }[kind]
    function fieldItem(name, description, html, css = "", js = "") {
      if (!prompts[name]) return item(name, description, html, css, js)
      const head =
        '<header><svg aria-hidden="true" viewBox="0 0 48 48" width="48" height="48" stroke="currentColor" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="' +
        (kind === "profile" && i === 4
          ? "M6 10H42V42H6ZM6 20H42M16 5V15M32 5V15M16 30L22 36L33 24"
          : kind === "profile" && i === 5
            ? "M24 13Q14 5 4 9V37Q14 33 24 41Q34 33 44 37V9Q34 5 24 13V41"
            : motifs[kind]) +
        '"/></svg><div><h2>' +
        ({
          "Brief editor": [
            "Plan the print run",
            "Prepare the handoff",
            "Outline the workshop",
            "Pitch your story",
            "Write an exhibit label",
            "Draft a release note",
          ],
          "Character budget": [
            "Describe your interests",
            "Describe your studio",
            "Introduce the band",
            "Define your team’s focus",
            "Introduce the event",
            "Add reading notes",
          ],
          "Live identity": [
            "Choose a pen name",
            "Name your studio",
            "Choose a stage name",
            "Name your team",
            "Title your event",
            "Name your reading list",
          ],
          "Profile preview": [
            "Preview your byline",
            "Preview your studio card",
            "Preview your band page",
            "Preview your team page",
            "Preview your event",
            "Preview your list",
          ],
          "Session options": [
            "Choose a technique",
            "Pick a time",
            "Select a studio",
            "Choose your route",
            "Choose a location",
            "Choose a desk",
          ],
          "Choice cards": [
            "Pick a paper size",
            "Select a deliverable",
            "Pick a session format",
            "Choose a story format",
            "Choose a material",
            "Classify the change",
          ],
        }[name]?.[i] || prompts[name]) +
        "</h2><p>" +
        caption +
        "</p></div></header>"
      return item(
        name,
        description,
        head + html,
        css +
          "header{display:grid;align-items:center;grid-template-columns:auto 1fr;gap:14px;padding-block:4px 18px;border-bottom:1px solid var(--tone)}header svg{background:var(--wash);padding:8px;color:var(--tone);border-radius:12px}header p{margin-top:5px;font-weight:400}input,textarea,select{padding:10px;min-height:44px}input:is([type=checkbox],[type=radio]){padding:0}input[type=range]{width:100%;padding-inline:0}label:has(input:is([type=checkbox],[type=radio])){min-height:44px;cursor:pointer}label:has(:checked){outline:2px solid var(--tone);outline-offset:2px}output:not(:empty){border-inline-start:4px solid var(--tone);padding:14px;background:var(--wash);font-variant-numeric:tabular-nums}textarea{resize:vertical}",
        js,
      )
    }
    switch (kind) {
      case "profile":
        return [
          fieldItem(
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
          fieldItem(
            "Character budget",
            "Write a description with a native character limit.",
            text(notes, max) +
              '<progress aria-label="Characters used" value="0" max="' +
              max +
              '"></progress>' +
              out(max + " characters left"),
            "progress{width:100%;accent-color:var(--tone)}output{text-align:end;font:13px monospace}",
            count,
          ),
          fieldItem(
            "Public path",
            "Turn a name into a readable URL segment locally.",
            input(label, sample, 'maxlength="50"') +
              "<small>Public address</small>" +
              out("/" + slug(project) + "/" + slug(sample)),
            pane + "output{font-family:monospace}",
            onField +
              'field.oninput=()=>{const path=(field.value.trim()||field.placeholder).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");note.value=path?"/' +
              slug(project) +
              '/" +path:"Use Latin letters or digits"}',
          ),
          fieldItem(
            "Interest chips",
            "Toggle several topics and review the selection.",
            choices("Select one or more tags", opts, true) + out(a),
            "fieldset{display:flex;flex-wrap:wrap}label{background:var(--wash);padding:9px 14px;border-radius:22px}",
            multi,
          ),
          fieldItem(
            "Profile preview",
            "Combine title, category and description in a local proof.",
            summaryBox,
            pane,
            summary,
          ),
        ]
      case "booking":
        return [
          fieldItem(
            "Cost estimate",
            "Adjust quantity to preview the cost at €" + max + " per unit.",
            range(label, sample, 1) + out("1 × €" + max + " = €" + max),
            pane + "output{font-size:30px}",
            onField +
              'field.oninput=()=>note.value=field.value+" × €' +
              max +
              ' = €"+field.value*' +
              max,
          ),
          fieldItem(
            "Session options",
            "Choose a session and compare its alternatives.",
            choices(
              [
                "Technique",
                "Time of day",
                "Rehearsal space",
                "Waterway",
                "Market location",
                "Desk type",
              ][i],
              compared,
            ) + out(compared[0]),
            "label.kit-flow{display:grid;grid-template-columns:auto 1fr;padding:12px;border:1px solid var(--tone);border-radius:8px}label:has(:checked){background:var(--wash)}",
            multi,
          ),
          fieldItem(
            "Availability",
            "Check a requested quantity against the remaining capacity.",
            number(label, sample, 1) + out(sample - 1 + " remaining"),
            pane,
            onField +
              'field.required=true\nfield.oninput=()=>{const ok=field.checkValidity();field.setAttribute("aria-invalid",!ok);note.value=ok?(field.max-field.value)+" remaining":"Choose 1 to "+field.max+" in whole units"}',
          ),
          fieldItem(
            "Date and slot",
            "Review a date and session without making a reservation.",
            '<div class="kit-grid">' +
              input("Preferred date", "", "type=date") +
              select(slot, opts) +
              (i === 2
                ? select("One-hour slot", [
                    "09:00–10:00",
                    "10:00–11:00",
                    "11:00–12:00",
                  ])
                : "") +
              "</div>" +
              out(),
            pane,
            summary,
          ),
          fieldItem(
            "Request preview",
            "Combine session details with a short note for a dry run.",
            '<div class="kit-grid">' +
              select(slot, opts) +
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
          fieldItem(
            "Target slider",
            "Adjust a personal target and see how it compares with the limit.",
            range(label, max, sample) +
              '<div class="limits"><span>1</span><span>' +
              max +
              "</span></div>" +
              out(sample + " of " + max),
            ".limits{display:flex;justify-content:space-between;margin-top:-18px;font-variant-numeric:tabular-nums}output{font-size:22px;font-weight:700}",
            onField +
              'field.oninput=()=>{note.value=field.value+" of "+field.max}',
          ),
          fieldItem(
            "Topic switches",
            "Choose multiple preferences and review them together.",
            choices("Include", opts, true) + out(a),
            "label{padding:10px 0;border-bottom:1px solid var(--tone);justify-content:space-between}input{order:1}",
            multi,
          ),
          fieldItem(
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
          fieldItem(
            "Default mode",
            "Pick the initial topic for a future visit. This preview stays in memory.",
            select("Default topic", opts) + out("Start with " + a),
            pane,
            'const select=document.querySelector("select")\nselect.onchange=()=>document.querySelector("output").value="Start with "+select.value',
          ),
          fieldItem(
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
          fieldItem(
            "Title check",
            "Check for a meaningful title on blur and while correcting it.",
            input(
              label,
              "e.g. " + sample,
              'maxlength="70" required minlength="3"',
            ) +
              "<small>Minimum length · 3 characters</small>" +
              out(),
            "input[aria-invalid=true]{border:2px solid #bc3850}",
            onField +
              'function check(){const ok=field.value.trim().length>=3;note.value=ok?"Title ready":"Enter at least three characters.";field.setAttribute("aria-invalid",!ok)}\nfield.onblur=check\nfield.oninput=check',
          ),
          fieldItem(
            "Choice cards",
            "Choose one option from a visual shortlist.",
            choices(
              [
                "Paper size",
                "Deliverable",
                "Session format",
                "Story format",
                "Material",
                "Change type",
              ][i],
              compared,
            ) + out(compared[0]),
            "@container(min-width:480px){fieldset{grid-template-columns:repeat(3,minmax(0,1fr))}}label.kit-flow{display:grid;grid-template-columns:auto 1fr;background:var(--wash);padding:14px}label:has(:checked){box-shadow:inset 0 0 0 2px var(--tone)}",
            multi,
          ),
          fieldItem(
            "Brief editor",
            "Edit a short brief and see a live summary.",
            summaryBox,
            pane,
            summary,
          ),
          fieldItem(
            "Draft review",
            "Switch from editing to reading a local draft.",
            input(label, sample) +
              text(notes, max) +
              button("Review draft") +
              out(),
            pane,
            'const b=document.querySelector("button"),title=document.querySelector("input"),body=document.querySelector("textarea"),note=document.querySelector("output")\nb.onclick=()=>{const review=!title.readOnly;title.readOnly=body.readOnly=review;note.value=review?(title.value.trim()||title.placeholder)+" · "+(body.value.trim()||"No notes"):"";b.textContent=review?"Edit draft":"Review draft"}',
          ),
          fieldItem(
            "Completion checklist",
            "Track which brief fields have been filled in.",
            input(label, sample) +
              text(notes, max) +
              '<label class="kit-flow"><input type="checkbox"> Confirm ' +
              ["size", "deliverable", "session", "story", "material", "type"][
                i
              ] +
              ": " +
              a +
              '</label><progress aria-label="Completion" max="3" value="0"></progress>' +
              out("0 of 3 ready"),
            "label.kit-flow{flex-wrap:nowrap;min-height:44px}progress{width:100%;accent-color:var(--ink)}",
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
