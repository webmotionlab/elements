import {
  rows,
  join,
  collection,
  item,
  button,
  details,
  out,
  switcher,
  select,
} from "./base.js"

const sites = rows(`
Index Press|Editions|New releases|Interviews|Book fairs|Issue no. 18|A conversation with Ida|September in Porto
Valley Club|Outdoors|Walks|Shelters|Maps|Heather ridge · 7 km|Birch hut · 8 bunks|North valley · 1 to 25,000
Nori Radio|Listen|On air|Archive|Guests|Low tide with Noa|Sessions from Kyoto|In the booth with Emi
Phase Studio|Portfolio|Work|Services|People|Arco visual identity|Art direction and type|Our Copenhagen studio
June Garden|Visit|Glasshouse|Orchard|Calendar|Tropical species|A guide to heirloom fruit|Sunday open garden
Type Foundry|Typefaces|Families|Specimens|Licensing|Fjord Sans · 9 weights|Test the display cut|Desktop and web use`)
const work = rows(`
Studio desk|Workspace|Briefs|Projects|Archive|3 briefs to review|12 active projects|62 past projects
Reading room|Library|Shelves|Loans|Requests|18 collections|7 books due|2 holds available
Dispatch hub|Operations|Routes|Drivers|Depots|5 routes today|11 on shift|4 depots open
Support desk|Inbox|Unassigned|Mine|Resolved|6 unassigned tickets|3 waiting for you|87 closed this week
Sound lab|Editing|Clips|Takes|Mixes|28 clips imported|4 alternate takes|2 mixes approved
Build room|Engineering|Branches|Builds|Releases|6 active branches|12 builds passed|Version 4.8 ready`)
const docs = rows(`
Field atlas|Birds|Habitats|Calls|Seasons|Reed beds at dawn|Short descending trill|Reed warblers return in May
Loom guide|Weaving|Tools|Warp|Weft|Shuttle and reed|Thread the frame|Alternate the rows
Brew notes|Filter coffee|Grind|Bloom|Pour|Medium fine|Wait 35 seconds|Two slow circles
Camera manual|Exposure|Aperture|Shutter|ISO|Control depth of field|Freeze movement|Balance sensor gain
Palette book|Color|Hue|Chroma|Lightness|Position on the wheel|Distance from gray|Perceived brightness
Rail handbook|Travel|Tickets|Baggage|Transfers|Keep your QR code handy|Two bags per passenger|Allow ten minutes`)
const steps = rows(`
Festival pass|Day visit|Choose day|Pick seats|Review|Sunday 14 June|Row 5 · Seats 8–9|Two entry passes
Print order|Photo book|Format|Finish|Proof|A5 landscape|Soft linen|Review 36 pages
New team|Setup|Profile|Roles|Invites|North Studio|Lead · Mira|3 invites prepared
City bike|Bike hire|Bike|Pickup|Return|Step-through frame|Central square|River station
Course plan|Enrollment|Subject|Schedule|Summary|Editorial design|Evenings · 6 weeks|Twelve lessons
Site launch|Checklist|Content|Preview|Approval|Check copy and links|Test all breakpoints|Request a final review`)
function build(kind) {
  return (project, [title, a, b, c, x, y, z], i) => {
    const keys = [a, b, c],
      values = [x, y, z]
    const links = join(
      keys,
      (v, j) => '<a href="#place-' + j + '">' + v + "</a>",
    )
    const panels = join(
      keys,
      (v, j) =>
        '<section id="place-' +
        j +
        '" class="kit-pane" tabindex="-1"><h3>' +
        v +
        "</h3>" +
        values[j] +
        "</section>",
    )
    const nav = switcher(keys, values, "aria-current")
    const combo = select("Open a destination", keys) + out(x)
    const change =
      'const field=document.querySelector("select")\nfield.onchange=()=>document.querySelector("output").value=' +
      JSON.stringify(values) +
      "[field.selectedIndex]"
    const active = "<h2>" + title + "</h2>"
    const layout = [
      "nav{border-bottom:1px solid var(--tone);padding-bottom:10px}",
      "nav{justify-content:space-between;font-family:Georgia,serif}",
      "nav{background:var(--wash);padding:10px;border-radius:6px}",
      "nav{justify-content:center}nav a{font-weight:bold}",
      "nav{border-block:1px solid var(--tone);padding-block:12px}",
      "nav{font:600 13px monospace}nav a{padding:6px}",
    ][i]
    const stamped = keys.map(
      (v, j) => '<span class="kit-label">0' + (j + 1) + "</span> " + v,
    )
    const index = join(keys, (v, j) => details(v, values[j]))
    const rails = join(
      keys,
      (v, j) => '<li><a href="#place-' + j + '">' + v + "</a></li>",
    )
    const path =
      '<nav aria-label="Location"><ol class="kit-flow"><li><a href="#guide">' +
      project +
      '</a></li><li><a href="#chapters">' +
      title +
      '</a></li><li aria-current="page">' +
      a +
      "</li></ol></nav>"
    const pathCss =
      'ol{list-style:none;padding:0;margin:0}li+li:before{content:"";display:inline-block;width:6px;height:6px;border-block-start:1px solid;border-inline-end:1px solid;transform:rotate(45deg);margin-inline-end:12px}li[aria-current]{font-weight:bold}section:target{outline:2px solid var(--tone);outline-offset:3px}h2{font:700 26px Georgia,serif}section p{margin:4px 0}'
    const pageControls =
      '<div class="kit-flow">' +
      button("Previous", "disabled") +
      button("Next") +
      "</div>"
    const stepper =
      "let i=0\nconst labels=" +
      JSON.stringify(keys) +
      ", notes=" +
      JSON.stringify(values) +
      '\nconst [prev,next]=document.querySelectorAll("button")\nfunction move(step){i=Math.max(0,Math.min(2,i+step));prev.disabled=i===0;next.disabled=i===2;document.querySelector("output").value=(i+1)+" / 3 · "+labels[i]+" · "+notes[i];document.querySelector("progress").value=i+1}\nprev.onclick=()=>move(-1)\nnext.onclick=()=>move(1)'
    const progress =
      '<progress aria-label="Current step" value="1" max="3"></progress>' +
      out("1 / 3 · " + a + " · " + x) +
      pageControls
    const search =
      "<label>Find in " +
      project +
      '<input type="search" placeholder="Try ' +
      b +
      '"></label><ul class="kit-stack">' +
      join(keys, (v, j) => "<li><b>" + v + "</b> " + values[j] + "</li>") +
      "</ul>" +
      out("3 matches")
    const find =
      'const field=document.querySelector("input"), items=[...document.querySelectorAll("li")]\nfield.oninput=()=>{let count=0;for(const li of items){li.hidden=!li.textContent.toLowerCase().includes(field.value.trim().toLowerCase());if(!li.hidden)count++}document.querySelector("output").value=count?count+(count===1?" match":" matches"):"No matches. Try another word."}'
    const cardLinks = join(
      keys,
      (v, j) =>
        '<a class="kit-pane" href="#place-' + j + '">' + stamped[j] + " ↘</a>",
    )
    const pathIcon = {
      site: "M3 4H29V28H3ZM3 11H29M12 12V28",
      workspace: "M3 4H14V14H3ZM19 4H29V14H19ZM3 19H14V28H3ZM19 19H29V28H19Z",
      guide: "M16 8Q9 3 2 6V26Q9 23 16 28Q23 23 30 26V6Q23 3 16 8V28",
      step: "M4 23H10V16H18V9H27M22 4L27 9L22 14",
    }
    const menuTitle =
      '<header><svg aria-hidden="true" viewBox="0 0 32 32" width="36" height="36" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="' +
      pathIcon[kind] +
      '"/></svg><div>' +
      active +
      "<small>" +
      {
        site: "Site directory",
        workspace: "Workspace navigation",
        guide: "Chapter guide",
        step: "Three stages",
      }[kind] +
      "</small></div></header>"
    const route =
      '<ol class="route">' +
      join(keys, (v, j) => "<li><b>0" + (j + 1) + "</b>" + v + "</li>") +
      "</ol>"
    function navigationItem(name, desc, html, css = "", js = "") {
      const stacked =
        "@container(max-width:390px){article .kit-flow{display:grid;grid-template-columns:1fr;justify-items:stretch}article .kit-flow>*{text-align:center;min-height:44px}}"
      css +=
        {
          Masthead:
            "nav.kit-flow a{display:grid;align-items:center;min-height:44px;font-size:15px}@container(max-width:450px){nav.kit-flow{display:grid;grid-template-columns:1fr;text-align:center}nav b{grid-column:1/-1}nav a{background:var(--wash);padding:4px}}",
          "Compact menu":
            "nav li a{display:block;padding:12px;font-size:16px;border-bottom:1px solid var(--tone)}",
          "Mega menu":
            "article nav.kit-grid small,article nav.kit-grid p{font-size:15px;line-height:1.55}",
          "Side rail": stacked,
          "Review strip": stacked,
          Contents:
            "nav ol{padding-inline-start:28px}nav ol a{display:block;padding:12px;font-size:16px;background:var(--wash);margin-block:5px}li::marker{font-weight:bold;color:var(--tone)}",
          Breadcrumb:
            "nav li{display:inline-flex;align-items:center;min-height:40px}nav li:before{flex:none}",
          "Chapter reader":
            "button{flex:1;min-height:44px}output{font-size:18px;padding:14px;background:var(--wash)}",
        }[name] || ""
      if (["Quick finder", "Glossary"].includes(name))
        css +=
          "ul.kit-stack{padding:0;list-style:none}li{padding:12px;border-inline-start:3px solid var(--tone);background:var(--wash)}li b{display:block;font-size:17px}output{font-weight:bold;color:var(--tone)}input{min-height:44px}"
      if (
        ![
          "Compact menu",
          "Footer map",
          "Mega menu",
          "Section switch",
          "Panel picker",
          "Workspace tree",
          "Command tiles",
          "Side rail",
          "Reference index",
          "Contents",
          "Milestone rail",
          "Stage selector",
          "Step navigation",
          "Step overview",
        ].includes(name)
      )
        return item(name, desc, html, css, js)
      const showSteps = ["Stage selector", "Step navigation"].includes(name)
      const section = html
        .replace(active, "")
        .replace("<details>", "<details open>")
      let body = menuTitle + (showSteps ? route : "") + section
      let styles =
        css +
        "header{display:flex;align-items:center;gap:14px;padding-block-end:16px;border-bottom:1px solid var(--tone)}header svg{flex:none;color:var(--tone)}header small{color:var(--tone)}summary{padding:5px 0}details[open]{border-inline-start:4px solid var(--tone)}section.kit-pane h3{margin-bottom:5px;color:var(--tone)}section:focus{outline:2px solid currentColor;outline-offset:2px}nav a{font-weight:600}output{font-size:clamp(18px,4cqw,26px);padding:16px;background:var(--wash);border-inline-start:4px solid var(--tone)}button{flex:auto;min-height:44px}"
      if (name === "Reference index") {
        body = body.replaceAll("<details>", "<details open>")
        styles +=
          "details{min-height:110px;border:1px solid var(--tone)}summary{font-size:17px;color:var(--tone)}"
      }
      if (name === "Section switch")
        styles +=
          "@container(max-width:390px){.kit-flow{display:grid;grid-template-columns:1fr}button{text-align:start}}"
      if (name === "Footer map")
        styles +=
          "footer nav.kit-flow{gap:12px;justify-content:space-between}footer nav a{padding:10px 12px;border:1px solid var(--tone);border-radius:4px;text-align:center;flex:auto}@container(max-width:370px){footer nav.kit-flow{display:grid;grid-template-columns:1fr;justify-items:stretch;width:100%}footer nav a{display:grid;place-items:center;min-height:44px;font-size:16px}}"
      if (name === "Mega menu")
        styles +=
          "article{width:min(96%,920px)}details nav.kit-grid{padding:10px 0;gap:12px;grid-template-columns:repeat(3,minmax(0,1fr))}details nav a{display:block;text-decoration:none;background:transparent;padding:12px;font-weight:400;border-top:2px solid currentColor}details nav a:hover strong{text-decoration-thickness:3px}details nav strong{display:block;font:700 18px system-ui;text-decoration:underline;margin-bottom:8px}details nav br{display:none}@container(max-width:520px){details nav.kit-grid{grid-template-columns:1fr}}.destination{padding-block:14px;border-bottom:1px solid var(--tone)}.destination:focus{outline:2px solid var(--tone)}"
      if (name === "Command tiles") {
        styles +=
          "nav.kit-grid a{font-size:17px}nav.kit-grid span{font-size:15px}section.kit-pane{display:grid;grid-template-columns:1fr 2fr;gap:14px;align-items:baseline}section.kit-pane h3{margin:0}@container(max-width:380px){section.kit-pane{grid-template-columns:1fr;gap:4px}}section.kit-pane:is(:target,:focus){padding:14px;background:var(--wash);outline:2px solid var(--tone)}"
      }
      if (showSteps) {
        styles +=
          ".route{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));list-style:none;padding:0;gap:6px}.route li{padding:8px 0;border-top:3px solid var(--wash)}.route b{display:block;color:var(--tone);font-size:18px}.route li[aria-current]{background:var(--ink);color:white;border-color:var(--tone);padding-inline:7px;font-weight:bold}.route li[aria-current] b{color:inherit}@container(max-width:370px){.route{grid-template-columns:1fr;gap:2px}.route li{display:flex;gap:10px;align-items:center;padding:5px 8px;border:0}.route b{font-size:14px}}"
        body = body
          .replace("<li>", '<li aria-current="step">')
          .replace("Open a destination", "Current stage")
        js +=
          '\nconst steps=[...document.querySelectorAll(".route li")]\nfunction mark(n){steps.forEach((s,j)=>{if(j===n)s.setAttribute("aria-current","step");else s.removeAttribute("aria-current")})}\n' +
          (name === "Stage selector"
            ? 'field.addEventListener("change",()=>mark(field.selectedIndex))'
            : 'for(const control of [prev,next])control.addEventListener("click",()=>mark(i))')
      }
      return item(name, desc, body, styles, js)
    }
    switch (kind) {
      case "site":
        return [
          navigationItem(
            "Masthead",
            "Jump from a wrapping site header to a section.",
            '<nav class="kit-flow" aria-label="Sections"><b>' +
              title +
              "</b>" +
              links +
              '</nav><div class="kit-grid">' +
              panels +
              "</div>",
            layout,
          ),
          navigationItem(
            "Mega menu",
            "Reveal destination summaries in a wide menu.",
            details(
              project === "Nori Radio"
                ? "Radio schedule and shows"
                : project === "June Garden"
                  ? "Plan your visit"
                  : "Explore " + title,
              '<nav class="kit-grid">' +
                join(
                  keys,
                  (v, j) =>
                    '<a href="#place-' +
                    j +
                    '"><strong>' +
                    v +
                    "</strong><br>" +
                    values[j] +
                    "</a>",
                ) +
                "</nav>",
            ) +
              join(
                [
                  [
                    "Preorder the autumn issue by 15 August.",
                    "Read about printing with natural pigments.",
                    "Find the press at table 14 in the east hall.",
                  ],
                  [
                    "Start at the ranger station and follow the yellow signs.",
                    "Reserve a bed before leaving the valley.",
                    "Printed route sheets are available at the visitor center.",
                  ],
                  [
                    "Tune in from 18:00 for two hours of ambient records.",
                    "Browse six field recordings from the spring residency.",
                    "Hear a conversation on collecting sound in public spaces.",
                  ],
                  [
                    "The identity pairs a modular wordmark with painted signage.",
                    "Projects begin with a half-day workshop.",
                    "Meet the designers and producers behind the work.",
                  ],
                  [
                    "The tropical collection opens at 10:00.",
                    "Look for the old cider varieties along the west wall.",
                    "Join the volunteer gardeners at the gate at noon.",
                  ],
                  [
                    "Compare the text and display weights at reading size.",
                    "Test the character set in a sample paragraph.",
                    "One seat covers a single designer across two devices.",
                  ],
                ][i],
                (text, j) =>
                  '<section class="destination" tabindex="-1" id="place-' +
                  j +
                  '"><h3>' +
                  values[j] +
                  "</h3><p>" +
                  text +
                  "</p></section>",
              ),
            layout,
          ),
          navigationItem(
            "Compact menu",
            "Navigate narrow screens with a native disclosure.",
            active +
              details("Menu", "<nav><ul>" + rails + "</ul></nav>") +
              panels,
            layout + "li{padding-block:6px}",
          ),
          navigationItem(
            "Section switch",
            "Switch local content and expose the current section.",
            active + nav.html,
            layout + "output{padding:16px;background:var(--wash)}",
            nav.js,
          ),
          navigationItem(
            "Footer map",
            "Jump from a compact footer index back to the content.",
            active +
              '<div class="kit-grid">' +
              panels +
              '</div><footer><nav class="kit-flow">' +
              links +
              "</nav></footer>",
            layout,
          ),
        ]
      case "workspace":
        return [
          navigationItem(
            "Side rail",
            "Switch a workspace panel from a persistent rail.",
            '<div class="rail">' + nav.html + "</div>",
            "@container(min-width:390px){.rail{display:grid;grid-template-columns:38% 1fr;gap:14px}.rail .kit-flow{display:grid}}output{padding:16px;background:var(--wash)}",
            nav.js,
          ),
          navigationItem(
            "Quick finder",
            "Filter destinations by name or current status.",
            search,
            "li{padding:6px;border-bottom:1px solid var(--wash)}",
            find,
          ),
          navigationItem(
            "Panel picker",
            "Select a destination with a compact native menu.",
            active + '<div class="kit-grid">' + combo + "</div>",
            "output{align-self:end;padding:10px;background:var(--wash)}",
            change,
          ),
          navigationItem(
            "Workspace tree",
            "Expand one branch or inspect several at once.",
            active + '<div class="tree">' + index + "</div>",
            "details{margin:8px 0;border-inline-start:3px solid var(--tone)}.tree{padding-left:12px;border-left:1px dotted}",
          ),
          navigationItem(
            "Command tiles",
            "Open one of three tools from numbered launch tiles.",
            active +
              '<nav class="kit-grid" aria-label="Tools">' +
              cardLinks +
              "</nav>" +
              panels,
            "nav.kit-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}nav a{display:grid;gap:8px;text-decoration:none;font-weight:bold;border:1px solid var(--tone)}nav a:hover{text-decoration:underline}nav span{font-variant-numeric:tabular-nums}section.kit-pane{border-radius:0;background:transparent;padding:10px 0;border-top:1px solid var(--tone)}section:target,section:focus{background:var(--wash);outline:2px solid var(--tone);padding-inline:10px}@container(max-width:420px){nav.kit-grid{grid-template-columns:1fr}nav a{display:flex;align-items:center;padding:11px}}",
          ),
        ]
      case "guide":
        return [
          navigationItem(
            "Contents",
            "Jump to a guide section from an ordered list.",
            active + "<nav><ol>" + rails + "</ol></nav>" + panels,
            layout,
          ),
          navigationItem(
            "Breadcrumb",
            "Show where the current reading sits inside its guide.",
            path +
              '<section class="kit-pane"><h2>' +
              a +
              "</h2><p>" +
              x +
              '</p></section><section id="guide" tabindex="-1"><small>' +
              project +
              '</small><h3 id="chapters" tabindex="-1">' +
              title +
              " · Other chapters</h3>" +
              details(b, y) +
              details(c, z) +
              "</section>",
            pathCss,
          ),
          navigationItem(
            "Chapter reader",
            "Page between three chapters with end stops.",
            active + progress,
            "progress{width:100%;accent-color:var(--ink)}",
            stepper,
          ),
          navigationItem(
            "Glossary",
            "Match a term or phrase across the guide.",
            active + search,
            "li::marker{color:var(--tone)}",
            find,
          ),
          navigationItem(
            "Reference index",
            "Compare independent reference entries side by side.",
            active + '<div class="kit-grid">' + index + "</div>",
            "details{align-self:start}",
          ),
        ]
      default:
        return [
          navigationItem(
            "Step navigation",
            "Move between completed and upcoming stages.",
            active + progress,
            "progress{width:100%;height:8px;accent-color:var(--ink)}output{font-size:18px}",
            stepper,
          ),
          navigationItem(
            "Milestone rail",
            "Expand the requirements at each milestone.",
            '<ol class="kit-stack">' +
              join(keys, (v, j) => "<li>" + details(v, values[j]) + "</li>") +
              "</ol>",
            "li::marker{font-weight:bold;color:var(--tone)}",
          ),
          navigationItem(
            "Step overview",
            "Jump directly to a stage to review its contents.",
            '<nav class="kit-grid">' + cardLinks + "</nav>" + panels,
            layout,
          ),
          navigationItem(
            "Stage selector",
            "Revisit a stage from a narrow task header.",
            '<div class="kit-pane">' + combo + "</div>",
            "output{padding-top:16px}",
            change,
          ),
          navigationItem(
            "Review strip",
            "Inspect each stage without losing the summary.",
            active +
              nav.html +
              details(
                project === "Site launch"
                  ? "Launch checklist"
                  : "All selections",
                values.join(" / "),
              ),
            "output{border-inline-start:3px solid;padding:8px}",
            nav.js,
          ),
        ]
    }
  }
}
export const navigation = [
  ...collection("Wayfinding", "site-menus", "Site menus", sites, build("site")),
  ...collection(
    "Wayfinding",
    "workspace-nav",
    "Workspace navigation",
    work,
    build("workspace"),
  ),
  ...collection(
    "Wayfinding",
    "guide-nav",
    "Documentation menus",
    docs,
    build("guide"),
  ),
  ...collection(
    "Wayfinding",
    "step-nav",
    "Steps & progress",
    steps,
    build("step"),
  ),
]
