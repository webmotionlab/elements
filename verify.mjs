import { recipes, documentFor } from "./index.js"
import assert from "node:assert/strict"
import test from "node:test"
test("unique identifiers and missing recipe", () => {
  assert.equal(new Set(recipes.map((r) => r.id)).size, recipes.length)
  assert.throws(() => documentFor("unknown"), RangeError)
})
test("cart examples retain variant, price and size", () => {
  for (const group of ["Cart line", "Save for later"]) {
    const record = recipes.find(
      (r) => r.group === group && r.id.startsWith("basket-views-record-shop-"),
    )
    assert.match(
      documentFor(record.id),
      /Vinyl LP · Gatefold.*€29 each · 12 inch/,
    )
  }
})
// Run a recipe script against the few elements it queries.
function run(record, elements) {
  const document = {
    querySelector: (selector) => [elements[selector]].flat()[0],
    querySelectorAll: (selector) => [elements[selector]].flat(),
  }
  new Function("document", record.js)(document)
}
test("selection styles do not match labels around a select", () => {
  // A chosen option also matches :checked.
  for (const r of recipes.filter((r) => r.html.includes("<select")))
    assert.doesNotMatch(r.css, /label:has\(:checked\)/, r.id)
})
test("end-aligned table columns align their headings too", () => {
  const tables = recipes.filter((r) =>
    /td:last-child\{text-align:end/.test(r.css),
  )
  assert(tables.length > 0)
  for (const r of tables)
    assert.match(
      r.css,
      /thead th:last-child,td:last-child\{text-align:end/,
      r.id,
    )
})
test("optional note hints do not indent the introduction", () => {
  const notes = recipes.filter((r) => r.group === "Optional notes")
  assert.equal(notes.length, 6)
  for (const r of notes)
    assert.match(r.css, /\.kit-pane p\{margin:8px 0 0;/, r.id)
})
test("limit checks count matching groups in words", () => {
  const reports = recipes.filter((r) => r.group === "Limit check")
  assert.equal(reports.length, 6)
  for (const record of reports) {
    const shares = [...record.html.matchAll(/<b>(\d+)%<\/b>/g)].map((m) => m[1])
    const input = { value: "0" },
      output = {}
    run(record, {
      input,
      output,
      li: shares.map((n) => ({
        querySelector: () => ({ textContent: n + "%" }),
      })),
    })
    for (const [value, count] of [
      ["0", "3 groups"],
      [String(Math.max(...shares)), "1 group"],
      ["100", "0 groups"],
    ]) {
      input.value = value
      input.oninput()
      assert.equal(output.value, value + "% and above · " + count, record.id)
    }
  }
})
test("request previews reject quantities outside the capacity", () => {
  const previews = recipes.filter((r) => r.group === "Request preview")
  assert.equal(previews.length, 6)
  for (const record of previews) {
    const max = record.html.match(/type="number" min="1" max="(\d+)"/)[1]
    const choice = { type: "select-one", value: "First" }
    const quantity = {
      type: "number",
      value: "1",
      max,
      setAttribute: (name, state) => (quantity[name] = state),
      removeAttribute: (name) => delete quantity[name],
      checkValidity: () =>
        quantity.value === "" ||
        (Number.isInteger(+quantity.value) &&
          +quantity.value >= 1 &&
          +quantity.value <= +max),
    }
    const notes = { type: "textarea", value: "" },
      output = {}
    run(record, { "input,textarea,select": [choice, quantity, notes], output })
    assert.equal(output.value, "First · 1 · No notes yet")
    // Theme borders skip fields that carry a validation state.
    assert(!("aria-invalid" in quantity), record.id)
    for (const value of ["", "-1", "0", "1.5", String(+max + 1)]) {
      quantity.value = value
      quantity.oninput()
      assert.equal(
        output.value,
        "First · Choose 1 to " + max + " · No notes yet",
        record.id + " accepted " + JSON.stringify(value),
      )
      assert.equal(quantity["aria-invalid"], "true")
    }
    quantity.value = max
    quantity.oninput()
    assert.equal(output.value, "First · " + max + " · No notes yet")
    assert(!("aria-invalid" in quantity))
  }
})
for (const r of recipes)
  test(r.id, () => {
    const html = documentFor(r.id)
    assert.ok(
      html.includes(r.html) && html.includes(r.css) && html.includes(r.js),
    )
    assert.ok(html.includes("prefers-reduced-motion"))
    assert.ok(documentFor(r.id, { still: true }).includes("@media all"))
  })
