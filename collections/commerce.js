import {
  rows,
  join,
  collection,
  item,
  button,
  details,
  out,
  select,
  switcher,
  total,
} from "./base.js"
const products = rows(`
Dawn mug|22|Chalk|Moss|Clay|Hand-thrown stoneware|320 ml|Dishwasher safe
Field lamp|84|Ink|Sand|Rust|Powder-coated steel|26 cm|Wipe with a dry cloth
Travel wrap|48|Honey|Dune|Berry|Brushed cotton|180 × 65 cm|Cold wash
Bike basket|55|Steel|Pine|Berry|Woven cord|12 litres|Rinse after rain
Studio clock|78|Slate|Pool|Mist|Recycled acrylic|30 cm|One AA battery
Pocket book|14|Oat|Lake|Poppy|Recycled paper|96 pages|Dot grid`)
const bundles = rows(`
Coffee flight|24|Guatemala|Kenya|Brazil|Filter roast|100 g each|Brew within four weeks
Picnic pack|35|Bread|Cheese|Fruit|Market selection|Serves two|Collect before noon
Herb garden|16|Mint|Basil|Dill|Kitchen starters|Three pots|Keep near a window
Pencil tin|19|Graphite|Charcoal|Chalk|Drawing set|Six pencils, two per type|Includes sharpener
Runner kit|46|Bottle|Belt|Cap|Lightweight kit|One size|Hand wash the belt and cap
Stationery box|32|Cards|Envelopes|Stamps|Letter writing set|Ten letters|Archival paper`)
const carts = rows(`
Record shop|29|Vinyl LP|Slipmat|Tote bag|Gatefold|12 inch|Ships in a rigid mailer
Desk supply|42|Desk pad|Pen tray|Clips|Cork and felt|60 × 35 cm|Flat pack
Gallery store|38|Print|Mount|Frame|Signed edition|A3|Acid-free backing
Weekend bakery|8|Rye loaf|Jam|Butter|Baked daily|700 g|Pickup only
Trail supply|27|Bottle|Cap|Sling|Stainless steel|600 ml|Leakproof lid
Craft corner|18|Wool|Needles|Pattern|Merino yarn|100 g|Dye lot 14`)
const service = rows(`
Poster order|35|Rolled print|Local pickup|Courier|Order P418|2 days|Keep the tube
Camera order|185|Instant camera|Studio desk|Parcel locker|Order C621|4 days|Keep the serial card
Chair order|240|Oak chair|Warehouse|Home delivery|Order F902|8 days|Two-person delivery
Jacket order|128|Wind shell|Store pickup|Postal service|Order J184|3 days|Keep the tags
Ceramics order|62|Vase|Workshop|Fragile courier|Order V034|6 days|Keep the inner box
Journal order|12|Quarterly issue|Bookshop|Letter post|Order Q243|5 days|For letter post, check the address on your receipt`)
const price = "output{font-size:clamp(20px,5cqw,30px);font-weight:750}"
const grid =
  "li{display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px solid var(--tone)}ul{padding:0}"
const shapes = [
  '<path d="M66 54H162V120Q162 151 131 151H97Q66 151 66 120Z"/><path d="M161 67Q215 65 191 105Q184 116 162 116" fill="none" stroke-width="10"/>',
  '<path d="M84 30H156L184 94H56Z"/><path d="M120 94V156M82 156H158" stroke-width="9"/>',
  '<path d="M54 31L101 17L180 137L129 154ZM101 17Q155 15 155 43L131 155L80 146L102 104L121 110L74 43Z" fill-rule="nonzero"/><path d="M126 136L171 123M120 127L165 114M84 136L108 141" stroke="white" stroke-width="4"/><path d="M130 154l6 10m4 -13l6 10m4 -13l6 10m4 -13l6 10m4 -13l6 10M82 146l-3 10m12 -9l-3 10m12 -8l-3 10" stroke-width="4"/>',
  '<path d="M45 70H195L172 151H68Z"/><path d="M74 70Q120 -19 166 70" fill="none" stroke-width="7"/><path d="M78 77L91 144M120 77V144M162 77L149 144" stroke="white" stroke-width="3"/>',
  '<circle cx="120" cy="90" r="72"/><path d="M120 40V90L158 115" fill="none" stroke="white" stroke-width="6"/>',
  '<path d="M65 20H175V160H65Z"/><path d="M80 20V160M98 54H156M98 65H145" stroke="white" stroke-width="3"/>',
]
const colors = [
  ["#bfa58e", "#376851", "#ab5133"],
  ["#242f4a", "#b59e65", "#9b4825"],
  ["#bc7813", "#c2a983", "#882c56"],
  ["#637783", "#126355", "#93315b"],
  ["#395671", "#14778b", "#9198b1"],
  ["#b5996a", "#2c548d", "#be3922"],
]
function build(kind) {
  return (project, [raw, a, b, c, detail, size, care], i) => {
    const cost = Number(raw),
      items = [a, b, c],
      values = [cost, Math.ceil(cost * 0.6), Math.ceil(cost * 0.25)]
    const pic =
      '<svg viewBox="0 0 240 180" aria-hidden="true"><g fill="currentColor" stroke="currentColor">' +
      shapes[i] +
      "</g></svg>"
    const art =
      "svg{--product-paper:#faf7f1;background:var(--product-paper);width:100%;max-height:210px;--finish:" +
      colors[i][0] +
      ";color:var(--finish);border-radius:8px}"
    const heading = "<h2>" + a + "</h2>"
    const count =
      '<label>Quantity<input type="number" value="1" min="1" max="9" required></label>'
    const calc =
      'const field=document.querySelector("input"),note=document.querySelector("output")\nfield.oninput=()=>note.value=field.checkValidity()?"€"+field.value*' +
      cost +
      ':"Choose 1 to 9"'
    const breakdown =
      "<ul>" +
      join(items, (v, j) => "<li>" + v + "<b>€" + values[j] + "</b></li>") +
      "</ul>"
    const choose = join(
      items,
      (v, j) =>
        '<label class="kit-flow"><input type="checkbox" value="' +
        values[j] +
        '" ' +
        (j === 0 ? "checked" : "") +
        ">" +
        v +
        " · €" +
        values[j] +
        "</label>",
    )
    const add =
      'const fields=[...document.querySelectorAll("input")]\nfor(const el of fields)el.oninput=()=>document.querySelector("output").value="€"+fields.reduce((sum,f)=>sum+(f.checked?Number(f.value):0),0)'
    const symbols = {
      bundle: [
        "M10 15H54V52H10ZM10 26H54M32 15V52M32 15C0 -10 15 28 32 15C64 -10 49 28 32 15",
        "M6 22H58L52 52H12ZM17 23L28 6M47 23L36 6M24 32V42M40 32V42",
        "M21 54L16 32H48L43 54ZM32 30Q8 30 9 10Q32 9 32 30Q32 4 56 6Q54 30 32 30",
        "M12 50L14 38L44 8L54 18L24 48ZM15 37L24 47M37 15L47 25M32 54H57",
        "M24 6H40V15H24ZM25 15L18 25V53Q18 58 24 58H40Q46 58 46 53V25L39 15M18 29H46M18 47H46M33 31L28 39H35L31 45",
        "M6 14H58V50H6ZM6 14L32 36L58 14M6 50L23 31M58 50L41 31",
      ],
      cart: [
        "M32 5A27 27 0 1 1 31.9 5ZM32 22A10 10 0 1 1 31.9 22ZM13 32Q14 15 32 13M51 32Q50 49 32 51",
        "M4 13H60V51H4ZM12 21H37V43H12ZM45 23H52M45 31H52",
        "M10 6H54V58H10ZM17 47L29 26L37 39L42 32L49 47ZM41 17H44V20H41Z",
        "M11 45Q0 22 23 14Q46 6 55 24Q65 44 43 50Q18 57 11 45ZM18 17L25 28M30 13L37 24M42 14L49 25",
        "M24 6H40V17Q49 22 49 32V56H15V32Q15 22 24 17ZM24 15H40M15 34H49",
        "M32 7A25 25 0 1 1 31.9 7ZM9 26Q42 22 46 52M15 14Q44 10 57 35M17 51Q16 32 31 30M29 56Q26 44 40 38",
      ],
      service: Array(6).fill(
        "M6 18L32 5L58 18V46L32 59L6 46ZM6 18L32 31L58 18M32 31V59M19 11L45 24V36",
      ),
    }
    function shopItem(name, desc, html, css = "", js = "") {
      if (name === "Product card")
        return item(
          name,
          desc,
          html.replace(
            "</b></div>",
            "</b></div><p>" + size + " · " + care + "</p>",
          ),
          css + "p{color:var(--tone)}button{min-height:44px}",
          js,
        )
      if (name === "Specifications")
        return item(
          name,
          desc,
          "<h2>" +
            detail +
            "</h2>" +
            html.replace(
              "<details><summary>Size",
              "<details open><summary>Size",
            ),
          css + "summary{padding:5px 0}",
          js,
        )
      if (
        ![
          "Price calculator",
          "Bundle builder",
          "Tier selector",
          "Set contents",
          "Cart line",
          "Save for later",
          "Order progress",
          "Return estimate",
          "Order help",
        ].includes(name)
      )
        return item(name, desc, html, css, js)
      const stamp =
        kind === "products"
          ? pic
          : '<svg viewBox="0 0 64 64" aria-hidden="true" stroke="currentColor" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="' +
            symbols[kind][i] +
            '"/></svg>'
      const headline =
        kind === "products"
          ? (i === 2 ? "Wrap · " : "") + detail
          : kind === "bundle"
            ? detail
            : kind === "cart"
              ? a + " · " + detail
              : detail + " · " + a
      const caption =
        kind === "bundle"
          ? "Full set · " + size
          : kind === "service"
            ? "Item value · €" + cost
            : "€" + cost + " each · " + size
      const header =
        "<header>" +
        stamp +
        "<div><h2>" +
        headline +
        "</h2><p>" +
        caption +
        "</p></div></header>"
      const body = html
        .replace("<h2>" + detail + "</h2>", "")
        .replace(heading, "")
        .replace(
          "<legend>" + detail + "</legend>",
          "<legend>Choose items</legend>",
        )
        .replace("<small>" + detail + " · " + size + "</small>", "")
        .replace("<details>", "<details open>")
      return item(
        name,
        desc,
        header + body,
        (kind === "products" ? art : "") +
          css +
          "header{display:grid;grid-template-columns:clamp(60px,19cqw,108px) 1fr;gap:16px;align-items:center;padding-bottom:16px;border-bottom:1px solid var(--tone)}header svg{display:block;width:100%;padding:12px;background:var(--wash);border-radius:8px;color:var(--tone)}header p{margin-top:5px;font-weight:650}button{flex:auto;min-height:44px}output{align-self:end;background:var(--wash);border-inline-start:4px solid;padding:14px}label.kit-flow{padding:12px;cursor:pointer;border:1px solid var(--tone);border-radius:6px}label:has(input:checked){background:var(--wash)}summary{padding:4px 0}li[aria-current]{border-inline-start:4px solid var(--tone)}",
        js,
      )
    }
    if (kind === "products") {
      const swatches = switcher(
        items,
        items.map((x) => x + " · €" + cost),
      )
      return [
        shopItem(
          "Color picker",
          "Pick a finish to recolor the product drawing.",
          '<div class="kit-grid">' +
            pic +
            '<div class="kit-stack"><h2>' +
            detail +
            "</h2>" +
            swatches.html +
            "</div></div>",
          art,
          swatches.js +
            '\nbuttons.forEach((b,i)=>{const choose=b.onclick;b.onclick=()=>{choose();document.querySelector("svg").style.color=' +
            JSON.stringify(colors[i]) +
            "[i]}})",
        ),
        shopItem(
          "Product card",
          "Save an item locally and review the finish.",
          pic +
            '<div class="kit-flow"><h2>' +
            detail +
            "</h2><b>€" +
            cost +
            "</b></div>" +
            button("Save item", 'aria-pressed="false"') +
            out(),
          art + "article{max-width:320px}",
          'const b=document.querySelector("button")\nb.onclick=()=>{const saved=b.getAttribute("aria-pressed")==="true";b.setAttribute("aria-pressed",!saved);document.querySelector("output").value=saved?"Removed from shortlist":"Saved in this preview"}',
        ),
        shopItem(
          "Specifications",
          "Compare dimensions, material and care notes.",
          '<div class="kit-grid">' +
            pic +
            '<div class="kit-stack">' +
            details("Material", detail) +
            details("Size", i === 5 ? "90 × 140 mm · " + size : size) +
            details(
              [
                "Cleaning",
                "Cleaning",
                "Wash instructions",
                "After rain",
                "Battery",
                "Page layout",
              ][i],
              care,
            ) +
            "</div></div>",
          art,
        ),
        shopItem(
          "Price calculator",
          "Estimate a line total without adding to a cart.",
          "<h2>" +
            detail +
            '</h2><div class="kit-grid">' +
            count +
            out(total(cost)) +
            "</div>",
          price,
          calc,
        ),
        shopItem(
          "Finish list",
          "Compare the available finishes and prices side by side.",
          '<div class="kit-grid">' +
            join(
              items,
              (s, j) =>
                "<div>" +
                pic.replace(
                  "<svg ",
                  '<svg style="color:' + colors[i][j] + '" ',
                ) +
                "<strong>" +
                s +
                " · €" +
                cost +
                "</strong></div>",
            ) +
            "</div>",
          art,
        ),
      ]
    }
    if (kind === "bundle") {
      const plans = switcher(
        ["Starter", "Pair", "Full set"],
        [
          a + " · €" + cost,
          a + " + " + b + " · €" + (cost + values[1]),
          items.join(" + ") + " · €" + (values.reduce((a, b) => a + b) - 4),
        ],
      )
      return [
        shopItem(
          "Bundle builder",
          "Select individual products to calculate a custom set.",
          "<fieldset><legend>" +
            detail +
            "</legend>" +
            choose +
            "</fieldset>" +
            out(total(cost)),
          price,
          add,
        ),
        shopItem(
          "Tier selector",
          "Preview each tier and a €4 full-set discount.",
          "<p>Save €4 when you choose the full set.</p>" + plans.html,
          "output{padding:16px;background:var(--wash)}",
          plans.js,
        ),
        shopItem(
          "Bundle breakdown",
          "Compare separate prices with the complete set.",
          "<h2>" +
            detail +
            "</h2><small>Individual prices</small>" +
            breakdown +
            "<h2>All three · €" +
            (values.reduce((a, b) => a + b) - 4) +
            "</h2><small>Save €4 on the set</small>",
          grid +
            "article small:last-child{padding:10px;background:var(--wash);color:var(--tone);font-weight:bold;font-size:16px}",
        ),
        shopItem(
          "Gift enclosure",
          "Preview a gift note on the bundle insert.",
          '<label>Gift note<textarea rows="2" maxlength="96"></textarea></label><div class="kit-pane"><h2>' +
            detail +
            "</h2>" +
            out("With love") +
            "<small>" +
            items.join(" · ") +
            "</small></div>",
          "output{font:italic 22px Georgia,serif;padding-block:12px}",
          'const note=document.querySelector("textarea")\nnote.oninput=()=>document.querySelector("output").value=note.value.trim()||"With love"',
        ),
        shopItem(
          "Set contents",
          "Check the contents and use instructions before choosing.",
          "<h2>" +
            detail +
            '</h2><div class="kit-grid">' +
            join(
              items,
              (s, j) =>
                '<section class="kit-pane"><small>0' +
                (j + 1) +
                "</small><h3>" +
                s +
                "</h3></section>",
            ) +
            "</div>" +
            details(
              [
                "Brewing window",
                "Collection deadline",
                "Plant care",
                "Accessories",
                "Washing instructions",
                "Paper quality",
              ][i],
              care,
            ),
        ),
      ]
    }
    if (kind === "cart") {
      const cutoff = cost * 3
      return [
        shopItem(
          "Cart line",
          "Change the number of items and check the line total.",
          heading +
            "<small>" +
            detail +
            " · " +
            size +
            '</small><div class="kit-grid">' +
            count +
            out(total(cost)) +
            "</div>",
          price,
          calc,
        ),
        shopItem(
          "Add-ons",
          "Compare optional accessories and update the estimated total.",
          heading +
            "<fieldset><legend>Select items for your bag</legend>" +
            choose +
            "</fieldset>" +
            out(total(cost)),
          price + "label{padding:9px;background:var(--wash)}",
          add,
        ),
        shopItem(
          "Spend target",
          "Show how much remains before a sample reward.",
          heading +
            '<div class="kit-flow"><span>€' +
            cost +
            " each</span><strong>Subtotal €" +
            cost +
            '</strong></div><label>Quantity <b aria-hidden="true">1</b><input type="range" min="1" max="5" value="1"></label><div class="kit-pane">Free delivery from €' +
            cutoff +
            '<progress value="' +
            cost +
            '" max="' +
            cutoff +
            '" aria-label="Reward threshold"></progress>' +
            out("€" + cost * 2 + " to free delivery") +
            "</div>",
          "progress,input{width:100%;accent-color:var(--tone)}progress{display:block;margin:8px 0}strong{font-size:18px}.kit-flow{justify-content:space-between}label b{float:inline-end}output{font-weight:bold}",
          'const field=document.querySelector("input"),meter=document.querySelector("progress")\nfield.oninput=()=>{const total=field.value*' +
            cost +
            ';meter.value=total;document.querySelector("label b").textContent=field.value;document.querySelector("strong").textContent="Subtotal €"+total;document.querySelector("output").value=total>=meter.max?"Free delivery unlocked":"€"+(meter.max-total)+" to free delivery"}',
        ),
        shopItem(
          "Save for later",
          "Move a line between the bag and a saved list.",
          "<h2>Shopping bag</h2>" +
            out(a + " · €" + cost) +
            button("Move to saved") +
            '<aside class="kit-pane">Saved for later · <span>Empty</span></aside>',
          'aside{font-size:13px}button{border:2px solid currentColor}button:after{content:"→";margin-inline-start:10px}',
          'const b=document.querySelector("button"),line=document.querySelector("output"),saved=document.querySelector("span"),name=line.value\nlet moved=false\nb.onclick=()=>{moved=!moved;line.value=moved?"Your bag is empty":name;saved.textContent=moved?name:"Empty";b.textContent=moved?"Return to bag":"Move to saved"}',
        ),
        shopItem(
          "Basket review",
          "Inspect three line items and packing details.",
          "<h2>" +
            detail +
            "</h2><small>Individual prices</small>" +
            breakdown +
            "<h2>Total · €" +
            values.reduce((a, b) => a + b) +
            "</h2>" +
            details("Packing notes", care),
          grid,
        ),
      ]
    }
    const delivery = switcher(
      [b, c],
      [size + " · included", size + " · €6 extra"],
    )
    return [
      shopItem(
        "Delivery method",
        "Compare collection and delivery fees.",
        heading + delivery.html + details("Preparation", care),
        price,
        delivery.js,
      ),
      shopItem(
        "Order progress",
        "Inspect each milestone of a sample order.",
        "<h2>" +
          detail +
          '</h2><ol class="kit-stack"><li>Confirmed · ' +
          a +
          '</li><li aria-current="step"><b>Preparing · ' +
          size +
          "</b></li><li>Delivery · " +
          c +
          "</li></ol>" +
          details("Handling", care),
        "li{padding:6px}li[aria-current]{background:var(--wash)}",
      ),
      shopItem(
        "Return estimate",
        "Compare a local return with a prepaid €5 label.",
        heading +
          select("Return route", [b, "Prepaid parcel"]) +
          out("Estimated refund · €" + cost),
        price,
        'const route=document.querySelector("select")\nroute.onchange=()=>document.querySelector("output").value="Estimated refund · €"+(' +
          cost +
          "-route.selectedIndex*5)",
      ),
      shopItem(
        "Receipt",
        "Review sample charges and order information.",
        "<h2>" +
          detail +
          "</h2><ul><li>" +
          a +
          "<b>€" +
          cost +
          "</b></li><li>" +
          c +
          "<b>€6</b></li><li>Total<b>€" +
          (cost + 6) +
          "</b></li></ul>" +
          details("Handling", care),
        grid + "article{max-width:410px;border-bottom:2px dashed}",
      ),
      shopItem(
        "Order help",
        "Answer delivery questions within the order view.",
        "<h2>" +
          a +
          "</h2>" +
          details("How long is preparation?", size) +
          details("Where can I collect?", b) +
          details(
            [
              "How do I protect the print?",
              "What do I need for service?",
              "How many people will deliver?",
              "What should I keep for returns?",
              "How do I repack the vase?",
              "How can I check the mailing address?",
            ][i],
            care,
          ),
      ),
    ]
  }
}
export const commerce = [
  ...collection(
    "Commerce",
    "product-views",
    "Product details",
    products,
    build("products"),
  ),
  ...collection(
    "Commerce",
    "bundle-views",
    "Bundles & gifts",
    bundles,
    build("bundle"),
  ),
  ...collection(
    "Commerce",
    "basket-views",
    "Cart & totals",
    carts,
    build("cart"),
  ),
  ...collection(
    "Commerce",
    "order-views",
    "Delivery & returns",
    service,
    build("service"),
  ),
]
