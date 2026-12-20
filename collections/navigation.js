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
Support desk|Inbox|Unassigned|Mine|Resolved|6 new tickets|3 waiting for you|87 closed this week
Sound lab|Editing|Clips|Takes|Mixes|28 clips imported|4 alternate takes|2 mixes approved
Build room|Engineering|Branches|Builds|Releases|6 active branches|12 builds passed|Version 4.8 ready`)
const docs = rows(`
Field atlas|Birds|Habitats|Calls|Seasons|Reed beds at dawn|Short descending trill|Returns in May
Loom guide|Weaving|Tools|Warp|Weft|Shuttle and reed|Thread the frame|Alternate the rows
Brew notes|Filter coffee|Grind|Bloom|Pour|Medium fine|Wait 35 seconds|Two slow circles
Camera manual|Exposure|Aperture|Shutter|ISO|Control depth of field|Freeze movement|Balance sensor gain
Palette book|Color|Hue|Chroma|Lightness|Position on the wheel|Distance from gray|Perceived brightness
Rail handbook|Travel|Tickets|Baggage|Transfers|Keep your QR code handy|Two bags per passenger|Allow ten minutes`)
const steps = rows(`
Festival pass|Day visit|Choose day|Pick seats|Review|Sunday 14 June|Row 5 · Seats 8–9|Two entry passes
Print order|Photo book|Format|Finish|Proof|A5 landscape|Soft linen|Review 36 pages
New team|Setup|Profile|Roles|Invites|Choose a team name|Assign a lead|Review invitees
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
      '\nconst [prev,next]=document.querySelectorAll("button")\nfunction move(step){i=Math.max(0,Math.min(2,i+step));prev.disabled=i===0;next.disabled=i===2;document.querySelector("output").value=labels[i]+" · "+notes[i];document.querySelector("progress").value=i+1}\nprev.onclick=()=>move(-1)\nnext.onclick=()=>move(1)'
    const progress =
      '<progress aria-label="Current step" value="1" max="3"></progress>' +
      out(a + " · " + x) +
      pageControls
    const search =
      "<label>Find in " +
      project +
      '<input type="search" placeholder="Try ' +
      b +
      '"></label><ul class="kit-stack">' +
      join(keys, (v, j) => "<li>" + v + " · " + values[j] + "</li>") +
      "</ul>" +
      out("3 matches")
    const find =
      'const field=document.querySelector("input"), items=[...document.querySelectorAll("li")]\nfield.oninput=()=>{let count=0;for(const li of items){li.hidden=!li.textContent.toLowerCase().includes(field.value.trim().toLowerCase());if(!li.hidden)count++}document.querySelector("output").value=count?count+(count===1?" match":" matches"):"No matches. Try another word."}'
    const cardLinks = join(
      keys,
      (v, j) =>
        '<a class="kit-pane" href="#place-' + j + '">' + stamped[j] + " ↘</a>",
    )
    switch (kind) {
      case "site":
        return [
          item(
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
          item(
            "Mega menu",
            "Reveal destination summaries in a wide menu.",
            details(
              "Explore " + title,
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
            ) + panels,
            layout,
          ),
          item(
            "Compact menu",
            "Navigate narrow screens with a native disclosure.",
            active +
              details("Menu", "<nav><ul>" + rails + "</ul></nav>") +
              panels,
            layout + "li{padding-block:6px}",
          ),
          item(
            "Section switch",
            "Switch local content and expose the current section.",
            active + nav.html,
            layout + "output{padding:16px;background:var(--wash)}",
            nav.js,
          ),
          item(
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
          item(
            "Side rail",
            "Switch a workspace panel from a persistent rail.",
            '<div class="rail">' + nav.html + "</div>",
            "@container(min-width:390px){.rail{display:grid;grid-template-columns:38% 1fr;gap:14px}.rail .kit-flow{display:grid}}output{padding:16px;background:var(--wash)}",
            nav.js,
          ),
          item(
            "Quick finder",
            "Filter destinations by name or current status.",
            search,
            "li{padding:6px;border-bottom:1px solid var(--wash)}",
            find,
          ),
          item(
            "Panel picker",
            "Select a destination with a compact native menu.",
            active + '<div class="kit-grid">' + combo + "</div>",
            "output{align-self:end;padding:10px;background:var(--wash)}",
            change,
          ),
          item(
            "Workspace tree",
            "Expand one branch or inspect several at once.",
            active + '<div class="tree">' + index + "</div>",
            "details{margin:8px 0;border-inline-start:3px solid var(--tone)}.tree{padding-left:12px;border-left:1px dotted}",
          ),
          item(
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
          item(
            "Contents",
            "Jump to a guide section from an ordered list.",
            active + "<nav><ol>" + rails + "</ol></nav>" + panels,
            layout,
          ),
          item(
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
          item(
            "Chapter reader",
            "Page between three chapters with end stops.",
            active + progress,
            "progress{width:100%;accent-color:var(--ink)}",
            stepper,
          ),
          item(
            "Glossary",
            "Match a term or phrase across the guide.",
            active + search,
            "li::marker{color:var(--tone)}",
            find,
          ),
          item(
            "Reference index",
            "Compare independent reference entries side by side.",
            active + '<div class="kit-grid">' + index + "</div>",
            "details{align-self:start}",
          ),
        ]
      default:
        return [
          item(
            "Step navigation",
            "Move between completed and upcoming stages.",
            active + progress,
            "progress{width:100%;height:8px;accent-color:var(--ink)}output{font-size:18px}",
            stepper,
          ),
          item(
            "Milestone rail",
            "Expand the requirements at each milestone.",
            '<ol class="kit-stack">' +
              join(keys, (v, j) => "<li>" + details(v, values[j]) + "</li>") +
              "</ol>",
            "li::marker{font-weight:bold;color:var(--tone)}",
          ),
          item(
            "Step overview",
            "Jump directly to a stage to review its contents.",
            '<nav class="kit-grid">' + cardLinks + "</nav>" + panels,
            layout,
          ),
          item(
            "Stage selector",
            "Revisit a stage from a narrow task header.",
            '<div class="kit-pane">' + combo + "</div>",
            "output{padding-top:16px}",
            change,
          ),
          item(
            "Review strip",
            "Inspect each stage without losing the summary.",
            active + nav.html + details("All selections", values.join(" / ")),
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
