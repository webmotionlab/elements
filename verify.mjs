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
    assert.match(documentFor(record.id), /Vinyl LP · Gatefold.*€29 each · 12 inch/)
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
