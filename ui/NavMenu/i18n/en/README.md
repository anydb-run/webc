# NavMenu Responsive Top Navigation Menu

Desktop displays horizontally arranged, independent glass capsule navigation links (reusing `Btn`'s `.BtnP`, matching the height and texture of the `.BtnC` on the right; the active item `.A` is indicated by an inset shadow). When the viewport width is `<= 700px`, they automatically collapse into a circular hamburger button. The first click loads the `ui/Side` side drawer navigation on demand, while also supporting HTML `<a>` link lists with progressive hydration and static rendering.

## Key Integration Points

Call `NavMenu(dom, pop_dom?, onPick?)` to mount it; it returns `[init, setActive, unmount]`. Use `init(items, active?)` to set both the links and the current page at once—each item only needs `[label, href]`. The current page can be a link address or a zero-based index; if omitted, it keeps the previous selection. To switch the current page on its own, use `setActive(key)`.

The desktop navigation and mobile drawer share an optional `onPick(href, index, label)` callback that returns no value. Once the callback is provided, the application handles navigation. For static navigation, call `navMenuHydrate` to bind existing links, and call the cleanup function it returns when unmounting.

## Usage

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Client-side rendering
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Home', '/zh/'],
  ['Docs', '/zh/doc/dev'],
  ['Components', '/zh/ui/']
], '/zh/')

// SSG static HTML progressive hydration (preserves SEO-direct `<a>` tags)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Features

- The desktop `.NavList > .NavLink.BtnP` and the mobile drawer `.NavDrawer > .NavLink` share the same state
- Desktop link styles are derived entirely from `.BtnP`, with no extra outer frame; the left edge aligns with the page content `.PageW`, requiring no negative margin compensation
- Supports SSG pre-rendered direct output and Web client-side rendering

## Parameters and Exports

- The default export `NavMenu(dom, pop_dom = null, onPick = null)` returns `[init, setActive, unmount]`. `pop_dom` is the mount container for the mobile drawer; when omitted, the menu root node is used.
- `init(items, active = last selection)` sets the link list and the active item. Each item is `[label, href]`; `active` accepts a link URL or a zero-based index.
- `setActive(indexOrHref)` updates the active item and collapses the mobile drawer. `onPick(href, index, label)` fires on desktop or drawer click; the active item is already updated and native navigation is prevented before the event.
- The named export `navMenuHydrate(root, pop_dom = $root(), onPick = null)` takes over a pre-rendered `.NavMenu`; `pop_dom` defaults to the page root node, and it returns an unmount function. Returns a no-op function if the button or list is missing.
