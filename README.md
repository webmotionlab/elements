# WebMotionLab / elements

937 portable controls, effects and page blocks with typed document generation. [Explore the catalog](https://github.com/webmotionlab/catalog) or browse [individual recipes](recipes.json) and [project collections](collections).

## Try it locally

Use Node 24 or 26 and npm. Run from this checkout.

```sh
npm test
node --input-type=module -e 'import {documentFor} from "./index.js"; console.log(documentFor("disclosure"))' > example.html
npm pack
```

Open example.html in a modern browser. In a separate app, install the resulting tarball with `npm install ../elements/webmotionlab-elements-0.1.0.tgz` (or use `pnpm add` or `yarn add` with that path).

```ts
import { documentFor, recipes } from "@webmotionlab/elements"
const html: string = documentFor("save", { still: false })
console.log(recipes.map(item => item.title), html)
```

## Document API

ESM with JSON import attributes and TypeScript declarations. The generator runs in Node or a compatible bundler. It reads no DOM at import time. Unknown IDs throw RangeError. Each record supplies purpose, timing, HTML, CSS, JS and a background color. Use the complete document in an iframe. Only use reviewed sources. Scripts assume their own document. Scope selectors and bind cleanup to unmount if embedding inline.

The optional still flag suppresses decorative motion. The dark flag applies a color inversion for inspection. Test final theme contrast independently. Style rules are inline. No CSS import or global reset is necessary in the host app. Importing the generator includes the complete recipe collection. Copy one document for the smallest payload.

## Collections

The five project-based categories contain 100 pattern groups. Each group shows six examples with different sample content and styling. In a collection, choose a project to see its five related patterns, or choose a pattern to compare projects. [Landing pages](https://ui.dots.to/#landing) includes 24 complete pages and 96 individual sections. [Booking estimates](https://ui.dots.to/#booking-fields/booking-fields-pottery-class-cost-estimate) and other form examples run locally. Each generated recipe also carries topic, group and project fields. Use the same document API for these examples, such as `documentFor("product-views-dawn-mug-color-picker")`.

[Application UI](https://ui.dots.to/#applications) contains 64 portable examples across four collections. Use the example ID with `documentFor` or copy the complete browser source.

| Collection | Try | Behavior |
| --- | --- | --- |
| [Navigation](https://ui.dots.to/#navigation) | `pager` | Switch result pages and check the first and last boundaries. |
| [Ecommerce](https://ui.dots.to/#ecommerce) | `shipping-meter` | Adjust quantities to see a shipping threshold. |
| [Authentication](https://ui.dots.to/#authentication) | `code-confirm` | Compare a fixed sample value and display feedback. |
| [Dashboards](https://ui.dots.to/#dashboards) | `support-board` | Filter and resolve local tickets. |

These examples use local state and sample data. Connect your own identity, checkout and data services in a real app. Use sample values only. The verification example does not authenticate anyone.

### Other collections

- Browse [cards](https://ui.dots.to/#cards), [feedback](https://ui.dots.to/#feedback), [tables](https://ui.dots.to/#tables) and [selection controls](https://ui.dots.to/#pickers). Each topic contains nine examples.
- Build a product page from [features](https://ui.dots.to/#features), [customer stories](https://ui.dots.to/#stories), [pricing](https://ui.dots.to/#plans) and [FAQs](https://ui.dots.to/#faqs).

- [Buttons](https://ui.dots.to/#buttons) cover size, emphasis, icon actions, groups, split controls and feedback. Supply application handlers. [Form fields](https://ui.dots.to/#inputs) include prefixes, validation and password visibility.
- Try [text formatting](https://ui.dots.to/#buttons/format-bar), [seat pricing](https://ui.dots.to/#marketing/seat-price) or a [shopping cart](https://ui.dots.to/#workspaces/cart) to see local interactions. Supply your own persistence and checkout logic.
- [Heroes](https://ui.dots.to/#heroes), [footers](https://ui.dots.to/#footers) and [backgrounds](https://ui.dots.to/#patterns) provide portable page treatments.
- [Page sections](https://ui.dots.to/#blocks) include summit, mono and album introductions, sessions and questions for bookings, a keyboard-operated board and a receipt with delivery totals. These use local sample data.
- [Effects](https://ui.dots.to/#effects) include prism, halo and eclipse lighting, weave, stamp and ribbon surfaces, a duotone print and a record sleeve.
- [Components](https://ui.dots.to/#components) include mute, quantity, rating and timeline. Connect state to your player, cart or form as appropriate.

## Patterns

- Use disclosure, pricing and hero for native Enter or Space expansion. The review dialog uses Escape, cancel and native focus return.
- Save toggles aria-pressed. Settings announces a local choice. Neither persists to a server. Use the [Laravel package](https://github.com/webmotionlab/laravel) for session preferences.
- Files filters a small table. Sort moves a task first and restores focus. Tabs is a radio-based display choice with arrow navigation. Compare is a native range control.
- Count enhances a labeled field with a custom element. The HTML length restriction works without JS. Keep the field inside the element before defining it.
- Chart, meter, ticket, wave and frame present data or original artwork. Replace sample data and corresponding labels together. Spot adds pointer lighting to a keyboard-operable disclosure.

Use the [framework bindings](https://github.com/webmotionlab/bindings) for component events and local rendering. No external runtime is required for these browser recipes.

## Updates and support

Preview 0.1.0. Repack a reviewed revision and reinstall the new tarball, or compare the copied source before reapplying local edits. See [changes](CHANGELOG.md), [contributions and support](CONTRIBUTING.md) and [MIT terms](LICENSE).
