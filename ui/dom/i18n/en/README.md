# Minimalist Native Web DOM Primitive Library

A zero-dependency toolkit of browser-native DOM manipulation, event binding, and idempotent cleanup that replaces hand-written boilerplate and works with headless DOM testing.

## Key Integration Points

After creating a node, use `$on` to store the unbind function for each event. Use `$un(un_li, onDone)` to compose them into a single unmount function that releases them in reverse order upon execution, then calls `onDone`. When replacing a local view, `$unClear(un_li)` only clears the current list, and you can continue collecting afterward.

## Usage Example

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Confirm')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Exported APIs

- Node creation: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (automatically sets `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Node read/write: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$one(root, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Tree operations: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(el)`, `$clear(el)`, `$root()`
- Events and cleanup: `$on(el, evt, fn, opt)` (supports `tap -> click` mapping and passive scroll listening), `$hub(target, evt, fn)` (shares a single native listener per target event via `WeakMap + Set` and automatically unbinds when the count reaches zero), `$esc(fn)`, `un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` returns a reusable unmount function. On the first unmount, it runs cleanup functions in reverse order, then removes the root node.
- `$trimChildren(el, count)` keeps the first `count` child elements and removes the extra trailing elements. After the list updates, existing nodes can be reused.
- `$onEsc(el, close, enabled?)` stops propagation and calls `close()` when Esc is released; it is ignored while an input method is composing. When a predicate function is passed, it only handles the event if `enabled()` is true; otherwise it lets the outer layer keep responding. Returns an unbind function.
- Imports `resizeBind` by default from `dom/resize.js`. `resizeBind(resize, ...el_li)` observes multiple nodes with the same `ResizeObserver` and returns a function that disconnects the observer.
- Import `watchLayout` as a named import from `dom/resize.js`. `watchLayout(onChange, ...el_li)` listens for both element size changes and `document.fonts` load-completion events, returning an idempotent cleanup function.
- Named-import `onDetach` and `onLeave` from `dom/detach.js`. `onDetach(el, onRemove)` invokes the callback once via a shared lazy-loaded `MutationObserver` when a mounted node is detached from the document; `onLeave(el, onRemove)` combines node unmounting with non-BFCache page `pagehide`, ensuring it fires only once.

## Scrolling, waiting, and layered closing

- Import `pointOn` as the default export from `dom/point.js`. `pointOn(document, fn)` subscribes to pointer movement across the entire page. Pass an element in place of `document` to receive only movement on that element and its descendants. The whole page shares a single input source. Where native pointer events are supported, one listener is registered; otherwise the shared layer normalizes mouse and touch input. The callback reads the same coordinates, pointer ID, type, and target element. The returned function unsubscribes; the listener is removed when the last subscriber leaves.
- `$lang(el)` reads the language tag of the element itself or its nearest ancestor. Returns `undefined` when no declaration exists or the tag is empty, suitable for passing to a tokenizer.
- `$pointX(rect, event, width = 1)` and `$pointY(rect, event, height = 1)` use the already-measured rect directly to return only the horizontal or vertical coordinate, without reading the layout again.
- `$point(el, event, width = 1, height = 1)` converts the pointer position into `[x, y]` within the element. By default it returns the relative position; passing the original image width and height yields image coordinates. Decimals and out-of-range values are preserved for continuous calculation while dragging.
- `$motionReduce()` returns a media query object for the system "reduce motion" preference. Read `.matches` to get the current setting, and listen to `change` to react to changes. Returns `undefined` when the environment lacks `matchMedia`.
- `$reveal(view, item, block = 'nearest')` scrolls only the specified vertical container to bring the current option into view. Passing `'center'` centers the option. This is suitable for menus, search results, and dropdown lists.
- `$busy(el, active)` sets or removes `aria-busy`. `$loadBox(host, target?)` adds a [Load](https://webc.site/zh/ui/Load) waiting animation inside the host and returns a placeholder node. By default, the placeholder node is marked as busy; when a `target` is passed, the container itself is marked instead. The placeholder node is removed when loading completes, and `$busy(target, false)` clears the state of the outer container.
- `$loadWait(task, signal)` displays a floating `Load` while awaiting a modal module and returns the original task's result. Import `../Load/_.js` before use. Remove the animation when the task completes or a cancellation signal is received. The dynamic import will still complete, so check `signal.aborted` before mounting.
- `layerBind` is imported by default from `dom/layer.js`. When a floating layer opens, call `layerBind(mask, close)`; when it closes or unloads, execute the cleanup function returned. [Box](https://webc.site/zh/ui/Box) and [Side](https://webc.site/zh/ui/Side) share the same closing order, and Esc handles only the most recently opened floating layer each time. Omitting `close` locks the layer to prevent accidentally closing lower layers.
