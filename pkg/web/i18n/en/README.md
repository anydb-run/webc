# @webc.site/web

A minimal primitive library for native DOM manipulation in browsers, with no virtual DOM or runtime template parsing overhead.

All interfaces can be automatically mapped to equivalent [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) node primitives by [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) under the [Lynx](https://lynxjs.org/) build mode.

## Usage

The demo is from [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $btn, $div, $on, $style, $toggle, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Mount a status bar with a click-to-copy action and return the unmount function
const mount = (dom) => {
  const root = $div('Copy'),
    btn = $btn('Btn'),
    status = $div('Status')

  $txt(btn, 'Copy URL')
  $txt(status, 'Idle')
  $style(root, { display: 'flex', gap: '8px' })
  $add(root, btn, status)
  $add(dom, root)

  const unTap = $on(btn, 'tap', async () => {
    await clipWrite(TEXT)
    $toggle(root, 'Done', true)
    $txt(status, 'Copied')
  })

  return () => {
    unTap()
    $rm(dom, root)
  }
}

export default mount
```

## Interfaces

### Node Creation

The following functions create corresponding element nodes and set `className` when a non-empty `cls` is provided:

- `$new(tag, cls)`: Creates an element with any tag name
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: Creates common semantic nodes
- `$btn(cls)`: creates a native button node with `type="button"` (built-in keyboard Enter/Space, focus, and accessibility support)
- `$scroll(cls)`: Creates a scrollable container element
- `$root()`: Returns `document.body`

### Node Operations

- `$txt(el, text)`: Sets `textContent`; passing `null` or `undefined` clears it to an empty string
- `$cls(el, cls)`: Overwrites the element's `className`
- `$toggle(el, cls, on)`: toggles a single class name on demand via `classList.toggle` without overwriting other class names (returns a boolean result)
- `$attr(el, key, val)`: Writes an attribute value; when `val` is `true`, writes an empty attribute, and when `val` is `false`, `null`, or `undefined`, removes the attribute
- `$style(el, style_obj)`: Supports both inline style strings and direct style object merging
- `$add(parent, ...child_li)`: Batch appends child nodes to the end
- `$ins(parent, child, ref)`: Inserts a child node before the `ref` node (appends to the end if `ref` is omitted)
- `$rm(parent, child)`: preferentially calls `child.remove()` to idempotently remove the node (falls back to `parent.removeChild` when unsupported)

### Event Listening

- `$on(el, evt, fn, opt)`: binds an event listener and returns an unbind function; automatically maps `tap` to `click`, and enables `{ passive: true }` by default for `scroll`/`wheel`/`touchstart`/`touchmove`
- `$esc(fn)`: Listens for the `Escape` key on `keyup` at `document.body`; if the current focus is inside an `INPUT` or `TEXTAREA`, it first triggers blur, otherwise calls `fn()`, and returns an unbind function

### CSS and cssLoad

Imported from `@webc.site/web/css.js`, these functions help independently packaged and online URL-imported components automatically mount and deduplicate styles:

- `css(txt, root = document)`: Deduplicates styles for `root` based on the provided text content, attempting injection via `CSSStyleSheet` and `adoptedStyleSheets` first, and falling back to writing into a `<style>` node if unsupported
- `cssLoad(url, doc = document)`: Deduplicates styles based on a normalized URL and appends a `<link rel="stylesheet">` to `document.head`

### clipWrite

Imported from `@webc.site/web/clip.js`, this calls the browser's `navigator.clipboard.writeText(text)` to write text to the clipboard.

### scrollBind

Imported from `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: Binds a hover-and-drag virtual scrollbar `bar` and slider `si` to `view` and `inner`, automatically synchronizing their dimensions via `ResizeObserver` and microtasks; returns a `[sync, unmount]` control tuple.
