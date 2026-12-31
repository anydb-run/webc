# Scroll Anchor Highlight Tracking

A lightweight, pure JS scroll listener that calculates the index of the currently viewed heading within the viewport or scroll container in real time, driving automatic highlighting of the sidebar table of contents. It also provides an automatic heading scanning tool called `spyScan`.

## Key Integration Points

Pass in the title nodes arranged in reading order and `onActive(index, el)`. Upon binding, the current item is synchronized immediately; subsequent callbacks fire only when the matched item changes. After the body content is rebuilt, detach the old listeners first, then rebind with the new title list.

## Usage Examples

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Parameters and Exports

- Default export `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: `target_li` is fixed as an array of elements, listens to the `scroll_view` scroll event, and calls `onActive(idx, el)` when the index of the matched element changes. Returns the cleanup function `unmount()`.
- The named export `spyScan(container, sel = 'h2[id], h3[id]')` scans heading elements with `id` attributes inside the container and returns `[[id, text, level, el], ...]`
