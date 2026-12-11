# Year-grouped date card timeline navigation

A sticky year-based timeline navigation for blog post lists and version logs. On desktop, it renders as liquid-glass cards without drop shadows, with a `3px double` selection border. On mobile (`<= 860px`), it automatically collapses into a horizontally snapping rail, paired with a `Side` full-archive drawer. Supports CSR rendering and SSG static hydration.

## Usage example

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Engine release', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Progressive hydration of static DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Parameters and exports

- Default export `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: returns `{ setGroups, setActive, setTitle, unmount }`
- Named export `timelineHydrate(root, pop_dom, onPick)`: centers and highlights the mobile card, and attaches the archive drawer to the trigger button. Returns an unmount function.
