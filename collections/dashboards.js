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
} from "./base.js"
const activity = rows(`
Reading room|Loans|Fiction|Reference|Comics|42 54 39 61 74 68
Trail counter|Walkers|Ridge|Woods|Lakeside|86 63 39 52 77 91
Listening desk|Streams|Albums|Playlists|Radio|70 81 63 90 84 98
Exhibit hall|Visitors|Gallery|Atrium|Studio|55 40 31 48 69 84
Community pool|Swims|Lanes|Lessons|Recreation|64 45 67 83 92 75
Bike station|Departures|City|Cargo|Electric|21 37 25 54 30 48`)
const ops = rows(`
Fulfillment|Parcels|Picking|Packing|Ready|23 12 41 16 26 52
Editorial|Stories|Draft|Editing|Proof|15 23 11 19 14 29
Service desk|Tickets|Open|Assigned|In review|40 23 16 28 34 10
Repair bench|Devices|Check in|Testing|Collect|18 16 29 24 11 36
Film lab|Rolls|Process|Scan|Return|55 44 29 31 55 42
Custom shop|Orders|Cutting|Assembly|Finish|26 41 34 23 33 46`)
const capacity = rows(`
Hotel desk|Rooms|Garden|Loft|Suite|28 12 8 32 24 10
Print floor|Hours|Press|Bindery|Trim|31 19 12 40 32 16
Media archive|Gigabytes|Photos|Footage|Audio|42 69 22 80 75 40
Train seats|Seats|Quiet|Family|Standard|26 42 86 30 58 92
Cold store|Pallets|Produce|Dairy|Frozen|41 18 37 54 25 60
Festival camp|Pitches|Meadow|Lake|Pines|64 20 48 70 30 56`)
const finance = rows(`
Cafe sales|Revenue|Food|Drinks|Retail|264 387 140 320 418 97
Studio budget|Expenses|Rent|Supplies|Travel|590 180 130 590 225 96
Bookshop|Sales|Books|Journals|Prints|219 120 86 350 94 78
Festival fund|Income|Tickets|Partners|Merch|880 435 123 914 490 196
Farm stand|Revenue|Fruit|Greens|Flowers|132 168 79 175 162 89
Project costs|Expenses|Research|Design|Build|420 570 820 381 660 730`)
const sum = (values) => values.reduce((a, b) => a + b, 0)
const pct = (v, max) => Math.round((v / max) * 100)
const money = (n) => "€" + n
const stat =
  "output{font-size:clamp(22px,6cqw,38px);font-variant-numeric:tabular-nums}"
const split =
  "li{display:flex;align-items:baseline;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid var(--tone)}ul{padding:0}b{font-variant-numeric:tabular-nums}"
const barCss =
  ".kit-plot{display:grid;grid-template-rows:auto auto auto;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);align-content:end;align-items:end;min-height:142px;column-gap:clamp(2px,2cqw,8px);text-align:center;font-size:12px}.kit-plot div{display:contents}.kit-plot span:last-child{align-self:start}.kit-plot i{display:block;border-radius:4px 4px 0 0;background:var(--tone);height:var(--h);margin:4px auto;width:min(100%,48px)}"
const tableCss =
  "table{border-collapse:collapse;font-variant-numeric:tabular-nums}th,td{text-align:end;padding:8px 4px;border-bottom:1px solid var(--tone)}th:first-child{text-align:start}"
function build(kind) {
  return (project, [label, a, b, c, data], n) => {
    const nums = data.split(" ").map(Number),
      names = [a, b, c],
      first = nums.slice(0, 3),
      last = nums.slice(3)
    const pretty = kind === "finance" ? money : String
    const ordering =
      last[0] >= last[1] && last[1] >= last[2] ? [2, 0, 1] : [0, 1, 2]
    const rows = (values) =>
      join(
        ordering,
        (i) =>
          '<li style="--share:' +
          pct(values[i], Math.max(...values)) +
          '%"><span>' +
          names[i] +
          "</span><b>" +
          pretty(values[i]) +
          "</b></li>",
      )
    const bars = (numbers, keys) =>
      '<div class="kit-plot">' +
      join(
        numbers,
        (v, i) =>
          "<div><span>" +
          pretty(v) +
          '</span><i aria-hidden="true" style="--h:' +
          pct(v, Math.max(...numbers)) +
          'px"></i><span>' +
          keys[i] +
          "</span></div>",
      ) +
      "</div>"
    const heading = "<h2>" + label + "</h2>"
    const delta = last.map((v, i) => v - first[i])
    const change = (v) => (v > 0 ? "+" : "") + v
    const table = (one, two) =>
      '<table><thead><tr><th scope="col">' +
      label +
      '</th><th scope="col">' +
      one +
      '</th><th scope="col">' +
      two +
      "</th></tr></thead><tbody>" +
      join(
        names,
        (v, i) =>
          '<tr><th scope="row">' +
          v +
          "</th><td>" +
          pretty(first[i]) +
          "</td><td>" +
          pretty(last[i]) +
          "</td></tr>",
      ) +
      "</tbody></table>"
    const metric = (title, val) =>
      '<section class="kit-pane"><small>' +
      title +
      "</small><h2>" +
      val +
      "</h2></section>"
    const compare =
      '<div class="kit-grid">' +
      metric("Previous", pretty(sum(first))) +
      metric("Current", pretty(sum(last))) +
      metric("Change", change(pct(sum(delta), sum(first))) + "%") +
      "</div>"
    const byName = switcher(
      names,
      last.map(
        (v, i) =>
          pretty(v) + " · " + pct(v, sum(last)) + "% of " + pretty(sum(last)),
      ),
    )
    const sortTitle = button("Sort by amount", 'aria-pressed="false"')
    const sort =
      'const button=document.querySelector("button"),list=document.querySelector("ul"),rows=[...list.children],values=' +
      JSON.stringify(ordering.map((i) => last[i])) +
      '\nbutton.onclick=()=>{const ranked=button.getAttribute("aria-pressed")!=="true";button.setAttribute("aria-pressed",ranked);const order=[0,1,2];if(ranked)order.sort((a,b)=>values[b]-values[a]);list.replaceChildren(...order.map(i=>rows[i]))}'
    const distribution =
      '<div class="kit-band" aria-hidden="true">' +
      join(last, (v) => '<i style="flex:' + v + '"></i>') +
      "</div><ul>" +
      join(
        names,
        (v, i) =>
          "<li><span>" +
          v +
          "<br>" +
          money(last[i]) +
          "</span><b>" +
          pct(last[i], sum(last)) +
          "%</b></li>",
      ) +
      "</ul>"
    const bandCss =
      split +
      '.kit-band{display:flex;gap:3px;height:20px}.kit-band i{background:var(--tone)}.kit-band i:nth-child(2){opacity:.65}.kit-band i:last-child{opacity:.35}li:before{content:"";width:10px;height:10px;background:var(--tone)}li:nth-child(2):before{opacity:.65}li:last-child:before{opacity:.35}li b{margin-left:auto}'
    const logs = join(names, (v, i) =>
      details(
        v + " · " + change(delta[i]) + (kind === "finance" ? " EUR" : ""),
        "Previous " +
          pretty(first[i]) +
          " · Change " +
          change(delta[i]) +
          " " +
          (kind === "finance" ? "EUR" : label.toLowerCase()),
      ),
    )
    const trend = kind === "activity"
    const breakdowns = trend
      ? ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
      : names
    const values = trend ? nums : last
    const breakdown =
      '<div class="summary-bars">' +
      join(
        breakdowns,
        (key, i) =>
          "<div><span>" +
          key +
          '</span><i aria-hidden="true" style="--percent:' +
          pct(values[i], Math.max(...values)) +
          '%"></i><b>' +
          pretty(values[i]) +
          "</b></div>",
      ) +
      "</div>"
    const breakdownStyle =
      ".summary-bars{display:grid;gap:8px;font-variant-numeric:tabular-nums}.summary-bars div{display:grid;grid-template-columns:30% 1fr auto;align-items:center;gap:12px}.summary-bars i{height:9px;border-radius:4px;background:var(--wash);overflow:hidden}.summary-bars i:after{content:'';display:block;width:var(--percent);height:100%;background:var(--tone)}"
    const rangeName = trend
      ? "January – June"
      : kind === "ops"
        ? "Closing shift"
        : "Current period"
    const strip =
      '<div class="report-total"><div><small>' +
      rangeName +
      "</small><h2>" +
      label +
      "</h2></div><strong>" +
      pretty(sum(values)) +
      "</strong></div>"
    const reportStyle =
      breakdownStyle +
      ".report-total{display:flex;align-items:center;justify-content:space-between;gap:8px;border-block-end:1px solid var(--tone);padding-bottom:14px;flex-wrap:wrap}.report-total strong{font:700 clamp(26px,7cqw,42px)/1 system-ui;color:var(--tone)}output{border-inline-start:4px solid;padding:14px;background:var(--wash)}button{flex:auto}"
    function report(name, desc, html, css = "", js = "") {
      if (
        ![
          "Trend trace",
          "Month inspector",
          "Queue rank",
          "Shift handoff",
          "Stage detail",
          "Change log",
          "Value rank",
          "Variance report",
        ].includes(name)
      )
        return item(name, desc, html, css, js)
      const ranked = name.endsWith("rank")
      const chart = ranked || name === "Trend trace" ? "" : breakdown
      const body = html.replace(heading, "")
      return item(
        name,
        desc,
        strip + chart + body,
        css +
          reportStyle +
          (ranked
            ? "li{position:relative;padding-bottom:15px;margin-bottom:8px;border:0}li:after{content:'';position:absolute;inset:auto 0 0;height:6px;border-radius:3px;background:linear-gradient(to right,var(--tone) var(--share),var(--wash) var(--share))}"
            : ""),
        js,
      )
    }
    if (kind === "activity") {
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
      const points = nums.map((v, i) => 10 + i * 56 + "," + (112 - v)).join(" ")
      const summary = join(
        months,
        (m, i) => "<div>" + m + "<b>" + nums[i] + "</b></div>",
      )
      return [
        report(
          "Monthly volume",
          "Compare the first six months with labeled columns.",
          heading + bars(nums, months),
          barCss,
        ),
        report(
          "Trend trace",
          "Read a trend alongside its exact monthly values.",
          "<figure><figcaption>" +
            label +
            ' · January to June</figcaption><svg viewBox="0 0 300 120" aria-hidden="true"><path d="M10 10V115H290" stroke="currentColor" fill="none"/><polyline points="' +
            points +
            '" stroke="currentColor" fill="none" stroke-width="3"/>' +
            join(
              nums,
              (v, i) =>
                '<circle cx="' +
                (10 + i * 56) +
                '" cy="' +
                (112 - v) +
                '" r="4" fill="currentColor"/>',
            ) +
            '</svg><div class="points">' +
            summary +
            "</div></figure>",
          "svg{display:block;width:100%;color:var(--tone)}.points{display:grid;grid-template-columns:repeat(6,1fr);text-align:center;gap:3px;font-size:13px}.points b{display:block;font-size:16px;color:var(--tone)}.points div{background:var(--wash);padding-block:6px;border-radius:4px}@container(max-width:280px){.points{grid-template-columns:repeat(3,1fr)}}",
        ),
        report(
          "Period change",
          "Compare two quarters and the relative change.",
          heading +
            compare +
            "<small>January–March compared with April–June</small>",
        ),
        report(
          "Month inspector",
          "Select an individual month to see the total.",
          select("Month", months) + out(nums[0] + " " + label.toLowerCase()),
          stat,
          'const field=document.querySelector("select")\nfield.onchange=()=>document.querySelector("output").value=' +
            JSON.stringify(nums) +
            '[field.selectedIndex]+" ' +
            label.toLowerCase() +
            '"',
        ),
        report(
          "Rolling totals",
          "Compare cumulative totals and identify the busiest month.",
          "<h2>Cumulative " +
            label.toLowerCase() +
            '</h2><div class="kit-flow"><strong>' +
            sum(nums) +
            "</strong> January – June</div>" +
            bars(
              nums.map((v, j) => sum(nums.slice(0, j + 1))),
              months,
            ) +
            '<div class="kit-pane">Largest monthly gain · <b>' +
            months[nums.indexOf(Math.max(...nums))] +
            " +" +
            Math.max(...nums) +
            "</b></div>",
          barCss +
            "strong{font:700 30px/1.1 system-ui;color:var(--tone)}.kit-plot>div:last-child i{border:2px solid currentColor}.kit-pane{padding:10px 12px}",
        ),
      ]
    }
    if (kind === "ops")
      return [
        report(
          "Stage load",
          "Check how many items sit in each stage.",
          heading +
            '<div class="kit-grid">' +
            join(names, (v, i) => metric(v, last[i])) +
            "</div>" +
            details("Total in flight", sum(last) + " " + label.toLowerCase()),
        ),
        report(
          "Queue rank",
          "Put the largest workload first or restore stage order.",
          heading + "<ul>" + rows(last) + "</ul>" + sortTitle,
          split,
          sort,
        ),
        report(
          "Shift handoff",
          "Compare volumes at the start and end of a shift.",
          table("Opening", "Closing"),
          tableCss,
        ),
        report(
          "Stage detail",
          "Inspect each queue and its share of total work.",
          heading + byName.html,
          stat,
          byName.js,
        ),
        report(
          "Change log",
          "Expand a stage for the difference since the prior shift.",
          heading + "<h3>Change since previous shift</h3>" + logs,
        ),
      ]
    if (kind === "capacity") {
      const left = last.map((v, i) => v - first[i]),
        available = sum(left)
      const meter = (v, i) =>
        "<label>" +
        v +
        " · " +
        first[i] +
        " / " +
        last[i] +
        " · " +
        pct(first[i], last[i]) +
        "%" +
        '<meter min="0" max="' +
        last[i] +
        '" value="' +
        first[i] +
        '"></meter></label>'
      return [
        report(
          "Utilization",
          "Read usage against each individual capacity.",
          heading +
            "<h2>" +
            pct(sum(first), sum(last)) +
            "% in use</h2><p>" +
            available +
            " " +
            label.toLowerCase() +
            " remaining</p>" +
            join(names, meter),
          "meter{display:block;width:100%;height:22px}",
        ),
        report(
          "Remaining space",
          "Find the most available capacity across groups.",
          heading +
            bars(left, names) +
            "<strong>" +
            available +
            " available</strong>",
          barCss,
        ),
        report(
          "Limit check",
          "Show only groups above a chosen usage threshold.",
          heading +
            '<label>Minimum utilization<input type="range" min="0" max="100" value="0"></label>' +
            out("0% and above") +
            "<ul>" +
            join(
              names,
              (v, i) =>
                "<li><span>" +
                v +
                '</span><meter aria-label="' +
                v +
                '" min="0" max="' +
                last[i] +
                '" value="' +
                first[i] +
                '"></meter><b>' +
                pct(first[i], last[i]) +
                "%</b></li>",
            ) +
            "</ul>",
          split +
            "li{display:grid;grid-template-columns:30% 1fr 4ch;align-items:center}meter{width:100%;height:18px}output{color:var(--tone);font-size:18px}",
          'const input=document.querySelector("input"),all=[...document.querySelectorAll("li")]\ninput.oninput=()=>{for(const li of all)li.hidden=parseInt(li.querySelector("b").textContent)<Number(input.value);document.querySelector("output").value=input.value+"% and above · "+all.filter(li=>!li.hidden).length+" groups"}',
        ),
        report(
          "Capacity ledger",
          "Inspect occupied and maximum counts in one table.",
          table("Used", "Limit") + metric("Available", available),
          tableCss,
        ),
        report(
          "Allocation model",
          "Estimate the impact of reserving remaining capacity.",
          heading +
            '<div class="kit-grid">' +
            metric("In use", sum(first)) +
            metric("Total capacity", sum(last)) +
            '</div><progress aria-label="Projected usage" value="' +
            sum(first) +
            '" max="' +
            sum(last) +
            '"></progress><label>Allocate more<input type="range" min="0" max="' +
            available +
            '" value="0"></label>' +
            out("0 added · " + available + " remaining"),
          stat +
            "output{background:var(--wash);padding:12px;font-weight:700}input{width:100%;height:36px}progress{width:100%;height:22px;accent-color:var(--tone)}",
          'const input=document.querySelector("input"),bar=document.querySelector("progress")\ninput.oninput=()=>{bar.value=bar.max-input.max+Number(input.value);document.querySelector("output").value=input.value+" added · "+(input.max-input.value)+" remaining"}',
        ),
      ]
    }
    return [
      report(
        "Category mix",
        "Compare contributions to the current total of " +
          money(sum(last)) +
          ".",
        heading + "<h2>" + money(sum(last)) + " total</h2>" + distribution,
        bandCss,
      ),
      report(
        "Period ledger",
        "Compare category totals across two periods.",
        table("Prior", "Current") + compare,
        tableCss,
      ),
      report(
        "Value rank",
        "Switch between category order and highest amount first.",
        heading + "<ul>" + rows(last) + "</ul>" + sortTitle,
        split,
        sort,
      ),
      report(
        "Category detail",
        "Review the share and amount for each category.",
        heading + byName.html,
        stat,
        byName.js,
      ),
      report(
        "Variance report",
        "Expand each line to see the change in euros.",
        "<h3>Change from prior period</h3>" + logs,
      ),
    ]
  }
}
export const dashboards = [
  ...collection(
    "Reports",
    "activity-reports",
    "Activity trends",
    activity,
    build("activity"),
  ),
  ...collection("Reports", "team-reports", "Operations", ops, build("ops")),
  ...collection(
    "Reports",
    "capacity-reports",
    "Capacity planning",
    capacity,
    build("capacity"),
  ),
  ...collection(
    "Reports",
    "finance-reports",
    "Financial reports",
    finance,
    build("finance"),
  ),
]
