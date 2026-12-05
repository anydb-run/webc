# @webc.site/web

A minimal primitive library for native DOM manipulation in browsers, with no virtual DOM or runtime template parsing overhead.

All interfaces can be automatically mapped to equivalent [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) node primitives by [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) under the [Lynx](https://lynxjs.org/) build mode.

## Usage

The demo is from [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Mount a status bar with a click-to-copy action and return the unmount function
const mount = (dom) => {
  const root = $div('Copy'),
    btn = $b('Btn'),
    status = $div('Status')

  $txt(btn, 'Copy URL')
  $txt(status, 'Idle')
  $attr(btn, 'role', 'button')
  $style(root, { display: 'flex', gap: '8px' })
  $add(root, btn, status)
  $add(dom, root)

  const unTap = $on(btn, 'tap', async () => {
    await clipWrite(TEXT)
    $cls(root, 'Copy Done')
    $txt(status, 'Copied')
  })

  return () => {
    unTap()
    root.parentNode?.removeChild(root)
  }
}

export default mount
```

## Interfaces

### Node Creation

The following functions create corresponding element nodes and set `className` when a non-empty `cls` is provided:

- `$new(tag, cls)`: Creates an element with any tag name
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: Creates common semantic nodes
- `$scroll(cls)`: Creates a scrollable container element
- `$root()`: Returns `document.body`

### Node Operations

- `$txt(el, text)`: Sets `textContent`; passing `null` or `undefined` clears it to an empty string
- `$cls(el, cls)`: Overwrites the element's `className`
- `$attr(el, key, val)`: Writes an attribute value; when `val` is `true`, writes an empty attribute, and when `val` is `false`, `null`, or `undefined`, removes the attribute
- `$style(el, style_obj)`: Supports both inline style strings and direct style object merging
- `$add(parent, ...child_li)`: Batch appends child nodes to the end
- `$ins(parent, child, ref)`: Inserts a child node before the `ref` node (appends to the end if `ref` is omitted)
- `$rm(parent, child)`: Removes the specified child node from its parent

### Event Listening

- `$on(el, evt, fn)`: Binds an event listener and returns an unbind function; for cross-platform consistency, the event name `tap` is automatically mapped to the browser's `click`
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
