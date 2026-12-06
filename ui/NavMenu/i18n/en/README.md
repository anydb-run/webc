# NavMenu Responsive Top Navigation Menu

On desktop, displays glass capsule navigation links horizontally (the active item features a double-stroke highlight `.A`); when viewport width `<= 700px`, it automatically collapses into a circular hamburger button that opens a `ui/Side` side-drawer navigation on click. Also supports progressively-hydrated, statically rendered HTML `<a>` link lists.

## Usage

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Client-side rendering
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Home', '/zh/', true],
    ['Docs', '/zh/doc/dev', false],
    ['Components', '/zh/ui/', false]
  ],
  document.body
)

// SSG static HTML progressive hydration (preserves SEO-direct `<a>` tags)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Features

- Desktop `.NavList > .NavLink` and mobile drawer `.NavDrawer > .NavLink` share the same state
- Active state `.A` adopts glassmorphism with a `3px double` border texture
- Supports SSG pre-rendered output, Web CSR, and Lynx PAPI cross-platform
