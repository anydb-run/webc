# Year-grouped date card timeline navigation

A year-grouped date card list for blog article listings and changelogs. On desktop it renders as a sticky sidebar; on narrow screens (`<= 860px`) it degrades to a standard full-width list. Supports CSR rendering and SSG static hydration.

## Key Integration Points

The timeline uses a grouped list as its data source. After `onPick(href, name)` is invoked, the application handles the navigation. `init(title, group_li)` synchronously updates the title, year groups, and total count. `setActive(indexOrHref)` updates only the current item. For static pages, simply call `timelineHydrate(root)` to take over tag filtering.

## Usage example

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blog', [
  ['2026', [['Engine Release', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Progressively hydrate the static DOM (mount tag dropdown filter)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parameters and exports

- `Timeline(dom, onPick = null, extraRender = null)` returns `[init, setActive, unmount]`.
- `init(title, group_li)` updates the title, groups, and counts. Each group is `[year, article list]`; each article is `[title, date, link, selected, ISO date]`. The link defaults to an empty string, selected defaults to false, and if the ISO date is omitted the displayed date text is used instead.
- `setActive(indexOrHref)` updates the active item by zero-based index or link address. Once `onPick(href, name)` is provided, clicking a card prevents the native navigation and invokes the callback; after the callback returns, the application decides whether to navigate.
- `extraRender(act)` receives the action-area node on first mount. You can append buttons or components and return a cleanup function.
- Named export `timelineHydrate(root)`: hydrates the SSR-rendered `.TagFilter` dropdown into `ui/TagFilter`, hides non-matching cards and empty year groups based on each card's `data-tag`, and returns an unmount function.
