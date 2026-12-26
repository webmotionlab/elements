import { rows, join, collection, item, details, switcher } from "./base.js"
const tools = rows(`
Relay Notes|Leave a clearer handoff.|A shared shift book for teams that rarely overlap.|Write a note|Flag a decision|Pass the shift|A three-minute writing guide|Includes a printable template
Still Hours|Make space for focus.|Plan a quiet hour around the rhythm of your studio.|Set a window|Mute the noise|Review your day|A week of focus prompts|Use the prompts offline
Frame Index|Find the right take.|A contact sheet that keeps your film notes with each roll.|Log the stock|Add a frame|Tag the selects|A pocket field sheet|Works with any camera
Flow Map|See where work waits.|Trace a project through the people and steps it depends on.|Draw the route|Mark the wait|Share the map|A sample project map|Designed for teams of two to eight
Verse Desk|Give every line a home.|Organize a notebook of fragments into a first collection.|Catch a line|Sort a theme|Build a sequence|A starter notebook|Plain text export
Patch Log|Make releases readable.|Collect product changes and turn them into a useful digest.|Group the fixes|Add context|Preview the issue|A sample changelog|Markdown friendly`)
const events = rows(`
Signal Week|Listen beyond the stage.|A day of sound design and independent radio in Berlin.|Field recording|Live mixing|Listening circle|13 May · Studio 4|Bring headphones
Green Table|Follow the harvest.|Meet growers and cooks over a long lunch near Aarhus.|Garden tour|Bread workshop|Shared lunch|8 June · Orchard Hall|All dishes are vegetarian
Letter Days|See the city in type.|A day of lettering and sign painting in Bristol.|Street walk|Brush practice|Poster display|22 April · East Market|Materials included
Night Circuit|Meet after dark.|An evening of creative coding and projected light in Oslo.|Open sketches|Shader session|Facade screening|10 October · Pier 6|Indoor seating available
Paper Assembly|Turn a page together.|Independent publishing and hand binding in Lisbon.|Book fair|Binding lesson|Reading hour|5 March · Casa 12|Family friendly
Tools Forum|Build for the next maintainer.|A practical software stewardship meet-up in Helsinki.|Project clinic|Migration lab|Maintainer panel|18 August · Dock House|Live captions available`)
const studios = rows(`
Moss Office|Spaces built for daily life.|A small architecture practice working with existing buildings.|Courtyard home|Corner shop|Reading loft|Renovation and interiors|First visits take 45 minutes
Rowan Studio|Identity with a human hand.|Illustration and print for independent cultural institutions.|Festival mural|Gallery guide|Record cover|Illustration and print|Available for autumn projects
Kiln Partners|Built from the ground up.|A ceramics practice making small batches for restaurants.|Serving bowl|Stone pitcher|Tea service|Bespoke tableware|Allow eight weeks for firing
Orbit Bureau|Motion for real spaces.|An installation studio bringing animated wayfinding to public places.|Station signage|Museum route|Theatre titles|Direction and production|Remote concept sessions available
Open Spine|Books that reward a second look.|An editorial studio for artists and small presses.|Photo atlas|Poetry series|Artist journal|Book design and binding|Small print runs welcome
North Bench|Make the work visible.|Industrial prototyping for teams testing their first physical product.|Desk light|Travel scale|Pocket timer|Models and test fixtures|Send a dimensioned sketch`)
const places = rows(`
West Pier|Take the long way home.|A self-guided walking route through the old harbor district.|Net sheds|Ferry landing|West lighthouse|4.2 km · 80 minutes|Start by the blue crane
Fern House|Stay a little closer to nature.|A woodland guesthouse beside a quiet lake in Sweden.|Garden room|Lake sauna|Forest path|Two nights · From €240|Breakfast included
Ochre Cafe|A slower start to the day.|Seasonal breakfasts and small-batch roasts in the old mill.|Filter coffee|Morning pastry|Market toast|Tuesday to Sunday · 8–15|Step-free entrance
Prism Hall|Watch the room change.|A collection of light installations in a converted glassworks.|Mirror room|Color corridor|Glass garden|Friday to Monday · 11–18|Quiet visits on Fridays
Orchard Books|A neighborhood of readers.|Independent books, public readings and a tiny courtyard library.|Staff shelf|Children’s corner|Courtyard|Daily · 10–18|Books in English, French and Danish
Canal Works|Learn by making.|A neighborhood workshop with shared tools and open studio hours.|Wood shop|Print room|Repair bench|Saturday · 10–16|Induction required for power tools`)
const themes = [
  [
    "How it works",
    "Preview guide",
    "Getting started",
    "Open the guide",
    "First steps",
    "Read each step in order and try it with a small project.",
  ],
  [
    "Program",
    "Visit details",
    "Plan your day",
    "See visitor notes",
    "Good to know",
    "Sessions run in the order shown. Leave a short break between sessions.",
  ],
  [
    "Selected work",
    "Studio details",
    "Project inquiry",
    "Read the project brief",
    "Working together",
    "Describe the audience, intended scale and timeframe before a first meeting.",
  ],
  [
    "Highlights",
    "Visitor guide",
    "Plan a visit",
    "Open visitor notes",
    "Before you go",
    "Allow extra time to explore the three highlights at your own pace.",
  ],
]
// Original, self-contained product and editorial graphics.
// Three separate studies for each studio, in project order.
const studies = [
  [
    '<path d="M25 92 96 40l76 52v76H25z"/><path d="M154 94h116v74H154z" fill="#ca7846"/><path d="M69 168v-54h33v54m85-50h58v32h-58z" fill="#ffefca"/><circle cx="224" cy="50" r="20" fill="#eea752"/>',
    '<path d="M40 43h220v124H40z"/><path d="M56 93h112v60H56zm133 0h44v74h-44z" fill="#f3e8cd"/><path d="M40 43h220l20 43H20z" fill="#e76d50"/><path d="M78 43 62 86m71-43-6 43m55-43 5 43m36-43 13 43" stroke="white" stroke-width="14"/>',
    '<path d="m22 103 130-79 121 79-18 2v69H44v-69z"/><path d="m96 107 56-46 56 46v42H96z" fill="#f3cb73"/><path d="M152 60v91M95 110h115" stroke="currentColor" stroke-width="7"/>',
  ],
  [
    '<path d="M0 180Q44 0 145 100T300 35" fill="none" stroke="#f17648" stroke-width="62"/><circle cx="90" cy="65" r="45"/><path d="M152 200 227 48 303 200z" fill="#f4c655"/>',
    '<path d="M48 43 146 23l100 20v132l-100-20-98 20z"/><path d="M146 23v132l100 20V43z" fill="#e47d54"/><circle cx="100" cy="92" r="30" fill="#ffe5ae"/><path d="M167 74l56 11m-56 12 56 11m-56 12 36 7" stroke="white" stroke-width="8"/>',
    '<circle cx="180" cy="100" r="75" fill="#19242c"/><circle cx="180" cy="100" r="26" fill="#f3ae5e"/><path d="M36 25h140v150H36z"/><path d="m50 138 33-80 29 62 34-48" stroke="#fcce87" stroke-width="16" fill="none"/>',
  ],
  [
    '<path d="M42 79q15 83 108 83t108-83z"/><ellipse cx="150" cy="79" rx="108" ry="33" fill="#cc764b"/><ellipse cx="150" cy="79" rx="87" ry="22" fill="#f6ce8c"/>',
    '<path d="M166 70q92-24 47 50l-44 19" fill="none" stroke="currentColor" stroke-width="13"/><path d="M62 36h120q-7 52 13 69 15 31-9 58H90q-24-30 2-68l7-35z"/><path d="M95 95h87" stroke="#e9b57a" stroke-width="13"/>',
    '<path d="M63 85h106l30-26-16 67q-5 25-32 25H91q-32-3-28-66M81 75q30-53 77 0"/><circle cx="119" cy="47" r="11"/><circle cx="65" cy="109" r="26" fill="none" stroke="currentColor" stroke-width="12"/><path d="M208 109h60l-6 40h-49z" fill="#d5794d"/>',
  ],
  [
    '<path d="M25 47h250v106H25z"/><path d="M55 100h66m-23-23 23 23-23 23M157 85h92m-92 30h62" stroke="#f8a65b" stroke-width="11" fill="none"/>',
    '<path d="M38 40h84v52H38zm132 70h90v54h-90z"/><path d="M51 150h82V60h109" fill="none" stroke="#f0854a" stroke-width="13"/><circle cx="48" cy="150" r="17" fill="#edb140"/><path d="m212 26 48 34-48 34z" fill="#f0854a"/>',
    '<path d="M20 24h260v152H20z"/><path d="m20 24 74 152h117l69-152z" fill="#e27b50"/><path d="M92 79h115m-96 31h76" stroke="#fff1d2" stroke-width="15"/>',
  ],
  [
    '<path d="M34 40h232v123H34z"/><path d="M48 54h202v95H48z" fill="#ffdb9d"/><path d="m48 149 81-79 59 56 26-30 36 53z"/><circle cx="192" cy="79" r="13" fill="#e06e52"/>',
    '<path d="M58 44h96v128H58zm76-18h106v134H134z"/><path d="M101 35h102v131H101z" fill="#e68d60"/><path d="M117 69h65m-65 19h41m-41 19h53" stroke="#fff4e0" stroke-width="8"/>',
    '<path d="M76 22h143v156H76z"/><path d="M92 22v156" stroke="#ffd99d" stroke-width="6"/><circle cx="151" cy="91" r="39" fill="#ef8750"/><path d="m131 143 42-91" stroke="white" stroke-width="4"/>',
  ],
  [
    '<path d="M87 169h136m-68 0V64h55" stroke="currentColor" stroke-width="12"/><path d="M178 40h62l29 50H149z"/><path d="m170 96-36 56h143l-27-56z" fill="#f3b74e"/>',
    '<rect x="49" y="46" width="202" height="87" rx="32"/><rect x="120" y="66" width="99" height="46" rx="7" fill="#e9985d"/><path d="M95 129v25q0 35 50 16" stroke="currentColor" stroke-width="11" fill="none"/>',
    '<circle cx="150" cy="105" r="72"/><circle cx="150" cy="105" r="52" fill="#f5d894"/><path d="M150 103V61m0 43 34 17M142 19h16" stroke="#ad5133" stroke-width="11"/>',
  ],
]
function study(project, work) {
  return (
    '<svg viewBox="0 0 300 200" aria-hidden="true" fill="currentColor">' +
    studies[project][work] +
    "</svg>"
  )
}

const fieldNotes = rows(`
Record the last change and who made it.|Name the decision and its deadline.|Leave one next action for the incoming team.
Block a quiet hour before the first meeting.|Pause alerts and keep one canvas open.|Mark the work worth carrying into tomorrow.
Note the film speed and roll number.|Pair a frame number with the aperture and light.|Circle the negatives to print first.
Connect the brief to its final approval.|Record the time between handoffs.|Give each bottleneck a named owner.
Save a fragment without editing it.|Group lines by an image they share.|Read the closing lines aloud in order.
Sort changes by the workflows they affect.|Describe the previous behavior in one sentence.|Check the release notes from a reader’s perspective.
09:30 · Capture station ambience in pairs.|11:15 · Layer your recordings at the console.|14:00 · Play back a two-minute sound diary.
10:00 · Pick herbs with the market gardeners.|11:00 · Shape sourdough rolls with the baker.|13:00 · Gather at the long orchard table.
10:15 · Sketch three painted shopfronts.|13:00 · Pull a clean stroke with a sign brush.|16:30 · Hang a two-color street alphabet.
18:00 · Bring a sketch to the shared screen.|19:30 · Build a light pattern from noise.|21:00 · Watch the harbor wall light up.
10:00 · Meet small presses at the book stalls.|12:30 · Stitch a pocket notebook by hand.|15:00 · Hear new work from local authors.
09:00 · Map the risks in a code handover.|11:00 · Practice a staged dependency update.|14:30 · Compare release routines with maintainers.
A shaded wing connects two existing buildings.|A folding counter opens directly to the street.|A roof window brings light to a narrow mezzanine.
A three-color frieze for the festival entrance.|Fold-out maps pair gallery rooms with artist notes.|A die-cut sleeve reveals the center label.
A low rim lets dishes stack on a shared table.|A thumb rest balances a full pour.|Nested cups fit a single oak tray.
Timed arrows direct passengers between platforms.|A moving line links rooms on separate floors.|Hand-drawn titles trace the stage curtain.
Wide spreads follow a changing shoreline.|A two-ink cover system links six volumes.|An exposed spine lets each sketch lie flat.
A hinged hood directs light across a desk.|A folding handle doubles as a luggage hook.|A raised bezel protects the winding dial.
0.0 km · Look for the ochre doors by the crane.|1.6 km · Cross the old boarding ramp.|4.2 km · Watch the channel from the lantern steps.
French doors open onto a private herb terrace.|Book the wood-fired cabin before sunset.|Follow the blue markers through the birch grove.
A rotating single origin, brewed to order.|Ask for the warm cardamom knot.|Rye topped with vegetables from the morning stalls.
Step between two walls of reflected sky.|Follow the spectrum from amber to violet.|See sunlight split through suspended prisms.
New recommendations every Thursday.|Picture books and a low reading bench.|An open-air reading table under the pear tree.
Cut and sand at a shared assembly table.|Pull a single-color proof on the flatbed.|Bring a loose hinge or a sticking drawer.`)
function artwork(kind, n) {
  if (kind === 2) return study(n, 0)
  const scenesByProject = [
    [
      "M54 26h142v125H54z M76 48h98v8H76zm0 24h76v8H76zm0 24h55v8H76z",
      "M150 18a82 82 0 1 0 1 0M142 39h13v57l44 26-7 12-50-30z",
      "M24 55h64l18-25h82l20 25h68v110H24z M150 65a44 44 0 1 0 1 0",
      "M30 30h68v48H30zm172 92h68v48h-68zM93 48h65v91h49v12h-61V60H93z",
      "",
      "M61 18h178v164H61zM89 46h122v15H89zm0 39h87v13H89zm0 38h112v13H89z",
    ],
    [],
    [],
    [
      "M114 158l14-98h44l14 98zM112 48l38-30 38 30zM0 164h300v12H0zM142 98h16v26h-16z",
      "M27 169L89 40l60 129zM107 169L174 12l71 157zM190 169l50-100 44 100z",
      "M48 53h163v45q0 65-80 65T48 98zM210 59h24a35 35 0 0 1 0 70h-24v-14h23a21 21 0 0 0 0-42h-23zM25 168h250v9H25z",
      "M35 171L147 16l121 155zM90 145l57-81 65 81z",
      "M41 32h45v139H41zm51 26h48v113H92zm57-9 44-16 47 124-44 16z",
      "M44 145L193 16l48 48L90 190zM84 139l8 9 111-100-8-8z",
    ],
  ]
  if (scenesByProject[kind][n])
    return (
      '<svg viewBox="0 0 300 200" aria-hidden="true"><circle cx="221" cy="58" r="42" fill="#ff985b"/><path fill-rule="evenodd" fill="currentColor" d="' +
      scenesByProject[kind][n] +
      '"/></svg>'
    )

  const dots = Array.from({ length: 7 }, (_, i) => i)
  const pattern = join(
    dots,
    (k) =>
      '<ellipse cx="' +
      (100 + k * 17) +
      '" cy="100" rx="' +
      (46 + n * 4) +
      '" ry="81" transform="rotate(' +
      (n * 13 + k * 7) +
      ' 150 100)" fill="none" stroke="currentColor" stroke-width="4"/>',
  )
  return '<svg viewBox="0 0 300 200" aria-hidden="true">' + pattern + "</svg>"
}
const heroCSS = [
  ".kit-hero{display:grid;align-items:center;gap:18px}@container(min-width:480px){.kit-hero{grid-template-columns:1.2fr 1fr}}",
  ".kit-hero{text-align:center}.kit-hero svg{max-height:190px;margin-block:16px}h1{font-style:italic}",
  ".kit-hero{display:grid;gap:12px}.kit-hero svg{order:-1;max-height:175px}h1{text-transform:uppercase;letter-spacing:-.04em}",
  ".kit-hero{display:grid;gap:16px;align-items:center}@container(min-width:440px){.kit-hero{grid-template-columns:2fr 3fr}.kit-hero svg{order:-1}}",
  ".kit-hero{display:grid;align-items:end;gap:16px}.kit-hero svg{max-height:205px;border-radius:90px 90px 0 0}@container(min-width:540px){.kit-hero{grid-template-columns:1fr 1fr}}",
  ".kit-hero{border:2px solid;padding:14px}.kit-hero svg{max-height:165px;margin-top:12px}h1{font-size:clamp(23px,5cqw,42px)}",
]
function build(kind) {
  return (project, [headline, desc, a, b, c, when, fact], n) => {
    const parts = [a, b, c]
    const [section, more, action, cta, info, guide] = themes[kind]
    const image =
      kind === 0 && n === 4
        ? '<svg viewBox="0 0 300 200" aria-hidden="true"><path fill="currentColor" d="M24 43q70-27 126 0 66-26 126 0v126q-62-23-126 0-58-23-126 0z"/><path d="M150 43v126M47 70h70M47 88h50M47 106h59m59-36h69m-69 18h48m-48 18h60" fill="none" stroke="#f5d1a2" stroke-width="5"/><path d="M218 27h22v52l-11-9-11 9z" fill="#e36948"/></svg>'
        : artwork(kind, n)
    const hero =
      '<div class="kit-hero"><div class="kit-stack"><h1>' +
      headline +
      "</h1><p>" +
      desc +
      "</p></div>" +
      image +
      "</div>"
    const visual =
      "svg{display:block;width:100%;border-radius:8px;color:var(--tone);background:var(--wash)}" +
      heroCSS[n]
    const notes = fieldNotes[kind * 6 + n]
    const spread =
      visual +
      " .spread{display:grid;align-items:center;gap:18px}.spread svg{max-height:176px}.spread p{line-height:1.6}.spread h2{color:var(--tone)}@container(min-width:450px){.spread{grid-template-columns:2fr 3fr}}.index-line{display:grid;grid-template-columns:auto 1fr;gap:16px;align-items:baseline;border-top:1px solid var(--tone);padding-top:14px}.index-line b{color:var(--tone);font:700 22px/1 Georgia}.index-line p{margin-top:5px}"
    const intro = (title, body) =>
      '<div class="spread">' +
      image +
      '<div class="kit-stack"><h2>' +
      title +
      "</h2><p>" +
      body +
      "</p><strong>" +
      when +
      "</strong></div></div>"
    const heroLayout =
      visual +
      (project === "Orchard Books"
        ? "h1{font-size:clamp(23px,5.6cqw,50px)}@container(min-width:540px){.kit-hero{grid-template-columns:3fr 2fr}}"
        : "")
    const boxes =
      '<div class="kit-grid">' +
      join(
        parts,
        (v, i) =>
          '<section class="kit-pane"><small>0' +
          (i + 1) +
          "</small><h3>" +
          v +
          "</h3><p>" +
          notes[i] +
          "</p></section>",
      ) +
      "</div>"
    const guideBlock =
      details(cta, guide) + join(parts, (v, i) => details(v, notes[i]))
    const nav =
      '<nav class="kit-flow"><a href="#overview">' +
      section +
      '</a><a href="#about">' +
      more +
      "</a></nav>"
    const page =
      nav +
      hero +
      '<section id="overview" tabindex="-1" class="kit-stack"><h2>' +
      section +
      "</h2>" +
      boxes +
      '</section><footer id="about" tabindex="-1" class="kit-stack"><h2>' +
      action +
      "</h2><p>" +
      when +
      "</p>" +
      details(cta, fact + " " + guide) +
      "</footer>"
    const chooser = switcher(
      parts,
      parts.map(
        (v, i) =>
          [
            "Step ",
            "Session ",
            "Project ",
            project === "Ochre Cafe" ? "Menu item " : "Stop ",
          ][kind] +
          (i + 1) +
          " of 3 · " +
          v +
          " — " +
          notes[i],
      ),
    )
    const heading = "<h2>" + section + "</h2>"
    const feature =
      kind === 2
        ? '<div class="kit-grid">' +
          join(
            parts,
            (v, i) =>
              "<figure>" +
              study(n, i) +
              "<figcaption>" +
              v +
              "</figcaption></figure>",
          ) +
          "</div>"
        : ""
    return [
      item(
        "Complete page",
        "Navigate a full landing page with an introduction, " +
          section.toLowerCase() +
          " and expandable details.",
        page,
        heroLayout +
          (n === 5 || project === "Prism Hall"
            ? "article .kit-hero{display:grid;align-items:center;text-align:start;border:0;padding:0;gap:14px}article .kit-hero svg{margin:0;order:0}@container(min-width:500px){article .kit-hero{grid-template-columns:3fr 2fr}.kit-grid{grid-template-columns:1fr}.kit-grid section{display:grid;grid-template-columns:36px 1fr 2fr;align-items:baseline;gap:10px}article .kit-pane small{margin:0}}"
            : "") +
          "article{width:min(96%,980px);gap:clamp(20px,5vw,46px)}nav{justify-content:end}footer{border-top:1px solid var(--tone);padding-top:18px}.kit-pane small{display:block;color:var(--tone);margin-bottom:20px}",
      ),
      item(
        "Hero section",
        "Introduce " +
          project +
          " with a self-contained illustration and a local call to action.",
        hero +
          "<strong>" +
          when +
          "</strong>" +
          details(cta, fact + " " + guide),
        heroLayout,
      ),
      item(
        section,
        "Present the key " + section.toLowerCase() + " in a compact block.",
        kind === 2
          ? heading + feature
          : intro(section, desc) +
              join(
                parts,
                (v, i) =>
                  '<div class="index-line"><b>0' +
                  (i + 1) +
                  "</b><section><h3>" +
                  v +
                  "</h3><p>" +
                  notes[i] +
                  "</p></section></div>",
              ),
        kind === 2
          ? visual +
              "figure{padding:10px 0;border-bottom:1px solid var(--tone)}figcaption{margin-top:8px}"
          : spread,
      ),
      item(
        "Interactive index",
        "Choose one of three highlights and see its position.",
        intro(kind === 2 ? "Browse selected work" : action, desc) +
          chooser.html +
          details(more, fact + " " + guide),
        spread +
          "output{padding:18px;background:var(--wash);border-inline-start:4px solid;font-size:17px}button{flex:auto}",
        chooser.js,
      ),
      item(
        "Information panel",
        "Answer practical questions about " +
          project +
          " before the next step.",
        intro(info, desc) + "<b>" + fact + "</b>" + guideBlock,
        spread + "details{align-self:start}summary{padding-block:4px}",
      ),
    ]
  }
}
export const landing = [
  ...collection("Landing", "software-pages", "Software pages", tools, build(0)),
  ...collection("Landing", "event-pages", "Event pages", events, build(1)),
  ...collection(
    "Landing",
    "studio-pages",
    "Studio portfolios",
    studios,
    build(2),
  ),
  ...collection(
    "Landing",
    "place-pages",
    "Local destinations",
    places,
    build(3),
  ),
]
