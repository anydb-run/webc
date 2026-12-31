# Asynchronous Module Mounting and Retry Loader

When waiting asynchronously, display [Load](../Load/); when a result is returned synchronously, render it directly. On failure, show a retry button. After unmounting, any late-arriving results are ignored.

## Key Integration Points

Required parameters are the host and `loader(signal)`. The loader returns a module; the module's default export accepts the host and can return an unload function. The optional `onReady()` is executed after a successful load or when the retry button is shown. `errTextGet()` supplies the retry text. Once the unload function is called, late-arriving modules will no longer be mounted.

## Usage Example

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Loading failed, click to retry'
)
```

## Parameters and Return Values

- `host`: The container node for mounting
- `loader`: A loading function `() => import(...)` that returns a module or a Promise. It must have a default export of `(dom) => unmount`.
- `onReady`: Optional completion callback (triggered after successful mounting or rendering of the retry button)
- `errTextGet`: Optional function to read the error message text, `() => string`
- Returns the `unmount()` cleanup function, which cancels any in-progress loading and unmounts mounted child views

## Load modules and data concurrently

`lazyView(host, load, render, options?)` displays a pending state in a dedicated container. Each attempt passes a new `AbortSignal` to `load`. On success, it calls `render(result)`, which may return a cleanup function. Optional settings include a retry-button callback `failed(button, host)`, a completion callback `onReady()`, and a pending view `pending(host, target)`. `target` specifies the node to mark as busy.

Call `lazyDialog(card, load, render, failed?)` inside the render callback of [Box](../Box/). It immediately focuses the dialog and sets `aria-busy`. Hand the returned cleanup function to the dialog so the request is cancelled when it closes.

```js
const loadDetail = loadDefault(() => import('./detail.js'))
const close = Box((card) =>
  lazyDialog(
    card,
    loadGroup([loadDetail, readDetail]),
    ([detail, data]) => detail(card, data)
  )
)
```

## Mount on demand into existing content

Use `lazySlot(host, un_li, load, render, pending?)` to place the pending prompt and retry button in a temporary node, preserving other content in the same container. The temporary node is automatically removed after rendering completes. Put child-view cleanup functions in `un_li` so they are released together when leaving the page.

`lazyGroup(host, un_li, load_li, render, pending?)` starts multiple tasks concurrently and shows a single pending prompt, passing results to `render` in the order they were provided. If any task fails, the entire group can be retried. Use [loadCached](../preload/) to cache modules that have already loaded successfully; data requests still use the cancellation signal from the current attempt.

By default, the `pending` state of these interfaces displays a circular spinner. For forms with a fixed number of rows, pass the function returned by [Skeleton Screen](../Load/); it receives the container and the target node marked as busy, and returns the node(s) to remove once loading completes. For additional content, pass `null` to show the retry button only on error.
