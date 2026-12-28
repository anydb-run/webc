# Sticky Frosted Sidebar Navigation Menu

Seamless liquid-glass ceiling-mounted side navigation panel (no external shadows), which smoothly collapses/appears in sync with the top navigation bar via `var(--nav-top, 68px)`, precisely positioning itself while constraining the visible area's height. It includes built-in title dividers, multi-level indentation (`.L3`), and a blue left-side indicator for the current state, supporting CSR dynamic rendering and SSG progressive hydration.

## Integration Notes

Pass a `[label, href, active, level]` list to preserve native link behavior. For in-site navigation, pass `onPick(href, index, label)`; the selected item updates first. Existing static menus can be bound directly with `menuHydrate`. Call the corresponding cleanup function on unmount.

## Usage Example

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Docs', [
  ['Getting Started', '#start', true],
  ['Directory Structure', '#tree', false, 3]
])

// Progressive hydration: static-render the DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parameters & Exports

- `Menu(dom, onPick = null, cls = '')` mounts the sidebar and returns `{ root, init, setActive, unmount }`. `cls` is appended to the root node's class name.
- `init(title, item_li)` synchronously updates the title and link list. Each item is `[label, href, active?, level?]`; when `level` is greater than 2, an indentation class such as `.L3` is used; when omitted, the item is treated as a top-level item. If the title is an empty string, the title bar is hidden.
- `setActive(indexOrHref)` updates the current item by zero-based index or link URL and scrolls it into view.
- When `onPick(href, index, label)` is provided, clicking a link updates the current item, prevents the native navigation, and invokes the callback; after the callback returns, the application decides on navigation.
- Named export `menuHydrate(root, onPick = null)`: directly takes over a pre-rendered `.Menu` node and returns `[setActive, unmount]`. If the node lacks `.MenuList`, returns no-op functions.
