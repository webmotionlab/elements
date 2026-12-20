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
Letter Days|See the city in type.|A weekend of lettering and sign painting in Bristol.|Street walk|Brush practice|Poster display|22 April · East Market|Materials included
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
Orchard Books|A neighborhood of readers.|Independent books, public readings and a tiny courtyard library.|Staff shelf|Children’s corner|Courtyard|Daily · 10–18|Books in three languages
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
function artwork(kind, n) {
  const dots = Array.from({ length: 7 }, (_, i) => i)
  const scenes = [
    '<rect x="36" y="24" width="228" height="154" rx="8" fill="white"/><path d="M56 48H242M56 144H138" stroke="currentColor" stroke-width="5"/>' +
      join(
        dots,
        (k) =>
          '<rect x="' +
          (55 + k * 28) +
          '" y="' +
          (72 + ((k + n) % 4) * 8) +
          '" width="17" height="' +
          (48 - ((k + n) % 4) * 8) +
          '" rx="4" fill="currentColor"/>',
      ),
    join(
      dots,
      (k) =>
        '<ellipse cx="' +
        (100 + k * 17) +
        '" cy="100" rx="' +
        (46 + n * 4) +
        '" ry="81" transform="rotate(' +
        (n * 13 + k * 7) +
        ' 150 100)" fill="none" stroke="currentColor" stroke-width="4"/>',
    ),
    '<rect x="54" y="30" width="120" height="144" transform="rotate(' +
      (-11 - n * 2) +
      ' 100 90)" fill="currentColor"/><circle cx="185" cy="96" r="63" fill="#ff985b"/><path d="M98 150L190 35L235 164Z" fill="white"/>',
    '<circle cx="' +
      (70 + n * 30) +
      '" cy="65" r="32" fill="#ff9256"/><path d="M0 166L95 62L176 131L226 77L300 146V200H0Z" fill="currentColor"/><path d="M0 195L114 127L187 164L234 114L300 153V200H0Z" fill="white" opacity=".6"/>',
  ]
  return (
    '<svg viewBox="0 0 300 200" aria-hidden="true">' + scenes[kind] + "</svg>"
  )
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
    const image = artwork(kind, n)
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
    const boxes =
      '<div class="kit-grid">' +
      join(
        parts,
        (v, i) =>
          '<section class="kit-pane"><small>0' +
          (i + 1) +
          "</small><h3>" +
          v +
          "</h3></section>",
      ) +
      "</div>"
    const guideBlock = details(info, guide) + details(more, when + " · " + fact)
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
          ["Step ", "Session ", "Project ", "Stop "][kind] +
          (i + 1) +
          " of 3 · " +
          v,
      ),
    )
    const heading = "<h2>" + section + "</h2>"
    const feature = [
      '<ol class="kit-stack">' +
        join(parts, (v, i) => "<li><h3>" + v + "</h3></li>") +
        "</ol>",
      '<div class="kit-stack">' +
        join(
          parts,
          (v, i) =>
            '<div class="kit-flow"><b>0' +
            (i + 1) +
            "</b><h3>" +
            v +
            "</h3></div>",
        ) +
        "</div>",
      '<div class="kit-grid">' +
        join(
          parts,
          (v, i) =>
            "<figure>" +
            artwork(kind, (n + i + 1) % 6) +
            "<figcaption>" +
            v +
            "</figcaption></figure>",
        ) +
        "</div>",
      '<div class="kit-pane">' +
        join(parts, (v, i) => "<p>0" + (i + 1) + " · " + v + "</p>") +
        "</div>",
    ][kind]
    return [
      item(
        "Complete page",
        "Navigate a full landing page with an introduction, " +
          section.toLowerCase() +
          " and expandable details.",
        page,
        visual +
          "article{width:min(96%,980px);gap:clamp(20px,5vw,46px)}nav{justify-content:end}footer{border-top:1px solid var(--tone);padding-top:18px}.kit-pane small{display:block;color:var(--tone);margin-bottom:20px}",
      ),
      item(
        "Hero section",
        "Introduce " +
          project +
          " with a self-contained illustration and a local call to action.",
        hero + details(cta, when + " · " + fact),
        visual,
      ),
      item(
        section,
        "Present the key " + section.toLowerCase() + " in a compact block.",
        heading + feature,
        visual +
          "li,figure,.kit-flow,.kit-pane p{padding:10px 0;border-bottom:1px solid var(--tone)}figcaption{margin-top:8px}",
      ),
      item(
        "Interactive index",
        "Choose one of three highlights and see its position.",
        "<h2>" + action + "</h2>" + chooser.html + details(more, when),
        "output{padding:20px;background:var(--wash);font-size:20px}",
        chooser.js,
      ),
      item(
        "Information panel",
        "Answer practical questions about " +
          project +
          " before the next step.",
        '<div class="kit-grid"><div class="kit-stack"><h2>' +
          info +
          "</h2><p>" +
          desc +
          '</p></div><div class="kit-stack">' +
          guideBlock +
          "</div></div>",
        "details{align-self:start}",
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
