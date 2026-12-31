# Transparent floating sticky-top navigation bar

A transparent, borderless dual-slot navigation bar that shares the `Lg` layout tokens `--w-max` and `--pad-x` to align left and right with the content below, collapses automatically as the scroll container scrolls down, and floats back in when scrolling up, and exports `[onNav, navEmit]` based on `rx.hook(true)` for page-wide coordination of external states such as `--nav-top`.

## Key Integration Points

`dom` is used to hold the navigation, and `scroll_view` is the container where scrolling actually occurs. Attach the left and right content to the two returned nodes respectively. The optional `onState(hidden, floated)` receives visibility and floating states. On page unload, clean up the child components, external subscriptions, and navigation respectively.

## Usage example

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Parameters and Exports

- Default export `Nav(dom, scroll_view, onState)`: mounts the left and right slots and the scroll visibility listener, returning `[left, right, unmount]`
- Named exports `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: bind existing navigation nodes and share visibility state notifications
