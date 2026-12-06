# @webc.site/lynx

A React-free [Lynx](https://lynxjs.org/) low-level Element PAPI wrapper and dual-thread i18n bridge library.

Provides node primitives with signatures consistent with [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), allowing the same component code to compile directly into `main.lynx.bundle` without a framework runtime layer.

## Usage

Demo from [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

```js
import {
  $add,
  $b,
  $cls,
  $div,
  $on,
  $txt,
  eventDispatch
} from '@webc.site/lynx'
import { pageInit, renderFlagSet } from '@webc.site/lynx/page.js'

// Mount the cross-platform counter view onto the Lynx page root node
const mount = (page) => {
  let count = 0
  const box = $div('Counter'),
    btn = $b('Btn'),
    label = $div('Label')

  $txt(btn, 'Add')
  $txt(label, 'Count: 0')
  $add(box, btn, label)
  $add(page, box)

  const unTap = $on(btn, 'tap', () => {
    ++count
    $cls(box, 'Counter Active')
    $txt(label, 'Count: ' + count)
  })

  return () => {
    unTap()
  }
}

export default mount
```

On startup, the main thread and background thread can respectively wire in `mtsI18nBind`, `btsI18nBind`, and `eventDispatch` to complete rendering and on-demand fetching:

```js
globalThis.__webcEvent = eventDispatch
```

## API

### Node and Event Primitives

The default entry exports a set of primitives with signatures matching the Web side:

- Node creation: `$new`, `$div`, `$b`, `$btn`, `$span`, `$a` (mapped to `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`), and `$root()`
- Node updates: `$txt(el, text)` (internally maintains `__CreateText` and `__CreateRawText` via a `WeakMap` and merges them into a microtask refresh), `$cls`, `$toggle(el, cls, on)` (incrementally adds/removes class names based on a `WeakMap<Set>` and syncs `__SetClasses`, returning a boolean result), `$attr`, `$style`, `$add`, `$ins`, `$rm`
- Event mechanism: `$on(el, evt, fn)` multiplexes `__AddEvent` based on token and callback sets (mapping `click` to `tap`); `eventDispatch(token, evt_data)` is forwarded from the global entry to trigger registered callbacks
- Placeholder compatibility: `$esc()` returns a no-op unbind function for unconditional business-side calls

### Page Lifecycle and Refresh

Imported from `@webc.site/lynx/page.js`:

- `pageInit(page)`: Records the page root node `PAGE` and the `__GetElementUniqueID` identifier
- `renderFlagSet(flag)`: Marks whether the first-frame synchronous rendering phase is active; no extra microtask refresh is queued during this period
- `flushSchedule()` / `flushNow()`: Coalesces multiple DOM primitive changes via microtask and uniformly invokes `__FlushElementTree`

### Dual-Thread Language Pack Bridge

Imported from `@webc.site/lynx/bridge.js` (constant names `MSG_I18N_LOAD`, `MSG_I18N_DATA` are defined in `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: Listens for `webc:i18n:data` on the main thread; upon receiving a language pack, writes it to the runtime cache and triggers a page refresh
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: Listens for `webc:i18n:load` on the background thread; requests the compact JSON pack for the corresponding language per `lang_map` and sends it back to the main thread

### clipWrite

Imported from `@webc.site/lynx/clip.js`, writes clipboard content to the host via `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`.

### scrollBind

Imported from `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: Sets the `scroll-view` scroll direction and hides system scrollbars; listens to `scroll` and `contentsizechanged` events to sync slider position and opacity; returns `[sync, unmount]`.
