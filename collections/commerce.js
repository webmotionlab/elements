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
Pencil tin|19|Graphite|Charcoal|Chalk|Drawing set|Six pencils|Includes sharpener
Runner kit|46|Bottle|Belt|Cap|Lightweight kit|One size|Hand wash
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
Journal order|12|Quarterly issue|Bookshop|Letter post|Order Q243|5 days|Check your address`)
const price = "output{font-size:clamp(20px,5cqw,30px);font-weight:750}"
const grid =
  "li{display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px solid var(--tone)}ul{padding:0}"
const shapes = [
  '<path d="M66 54H162V120Q162 151 131 151H97Q66 151 66 120Z"/><path d="M161 67Q215 65 191 105Q184 116 162 116" fill="none" stroke-width="10"/>',
  '<path d="M84 30H156L184 94H56Z"/><path d="M120 94V156M82 156H158" stroke-width="9"/>',
  '<path d="M50 54L162 20L190 126L78 160Z"/><path d="M66 64L166 35M77 143L185 110" stroke="white" stroke-width="5"/>',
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
    if (kind === "products") {
      const swatches = switcher(
        items,
        items.map((x) => x + " · €" + cost),
      )
      return [
        item(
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
        item(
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
        item(
          "Specifications",
          "Compare dimensions, material and care notes.",
          '<div class="kit-grid">' +
            pic +
            '<div class="kit-stack">' +
            details("Material", detail) +
            details("Size", size) +
            details("Good to know", care) +
            "</div></div>",
          art,
        ),
        item(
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
        item(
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
        item(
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
        item(
          "Tier selector",
          "Preview each tier and a €4 full-set discount.",
          "<h2>" + detail + "</h2>" + plans.html,
          "output{padding:16px;background:var(--wash)}",
          plans.js,
        ),
        item(
          "Bundle breakdown",
          "Compare separate prices with the complete set.",
          breakdown +
            "<h2>All three · €" +
            (values.reduce((a, b) => a + b) - 4) +
            "</h2><small>Save €4 on the set</small>",
          grid,
        ),
        item(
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
        item(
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
            details(size, care),
        ),
      ]
    }
    if (kind === "cart") {
      const cutoff = cost * 3
      return [
        item(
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
        item(
          "Add-ons",
          "Compare optional accessories and update the estimated total.",
          heading +
            "<fieldset><legend>Items in your bag</legend>" +
            choose +
            "</fieldset>" +
            out(total(cost)),
          price + "label{padding:9px;background:var(--wash)}",
          add,
        ),
        item(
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
        item(
          "Save for later",
          "Move a line between the bag and a saved list.",
          "<h2>Shopping bag</h2>" +
            out(a + " · €" + cost) +
            button("Move to saved") +
            '<aside class="kit-pane">Saved for later · <span>Empty</span></aside>',
          "aside{font-size:13px}",
          'const b=document.querySelector("button"),line=document.querySelector("output"),saved=document.querySelector("span"),name=line.value\nlet moved=false\nb.onclick=()=>{moved=!moved;line.value=moved?"Your bag is empty":name;saved.textContent=moved?name:"Empty";b.textContent=moved?"Return to bag":"Move to saved"}',
        ),
        item(
          "Basket review",
          "Inspect three line items and packing details.",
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
      item(
        "Delivery method",
        "Compare collection and delivery fees.",
        heading + delivery.html + details("Preparation", care),
        price,
        delivery.js,
      ),
      item(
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
      item(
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
      item(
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
      item(
        "Order help",
        "Answer delivery questions within the order view.",
        "<h2>" +
          a +
          "</h2>" +
          details("How long is preparation?", size) +
          details("Where can I collect?", b) +
          details("What should I keep in mind?", care),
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
