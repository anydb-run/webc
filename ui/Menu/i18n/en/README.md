# Sticky Frosted Sidebar Navigation Menu

Seamless liquid-glass ceiling-mounted side navigation panel (no external shadows), which smoothly collapses/appears in sync with the top navigation bar via `var(--nav-top, 68px)`, precisely positioning itself while constraining the visible area's height. It includes built-in title dividers, multi-level indentation (`.L3`), and a blue left-side indicator for the current state, supporting CSR dynamic rendering and SSG progressive hydration.

## Usage Example

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Documentation',
  [
    ['Getting Started', '#start', true],
    ['Directory Structure', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Progressive hydration: static-render the DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parameters & Exports

- Default export `Menu(dom, title, item_li, onPick)`: items are `[label, href, active, level]`. Returns `{ setItems, setActive, setTitle, unmount }`
- Named export `menuHydrate(root, onPick)`: takes over a pre-rendered `.Menu` node directly. Returns `[setActive, unmount]`
