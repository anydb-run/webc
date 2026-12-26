# Asynchronous Module Mounting and Retry Loader

Show [Load](../Load/) immediately when loading; show a retry button on failure. After unloading, late results are ignored.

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
- `loader`: A module loading function that returns a Promise, `() => import(...)`. It must provide a default export `(dom) => unmount`
- `onReady`: Optional completion callback (triggered after successful mounting or rendering of the retry button)
- `errTextGet`: Optional function to read the error message text, `() => string`
- Returns the `unmount()` cleanup function, which cancels any in-progress loading and unmounts mounted child views

## Load modules and data concurrently

`lazyView(host, load, render, failed?, onReady?, target?)` displays a waiting state inside a dedicated container. Each attempt passes a fresh `AbortSignal` to `load`. On success, `render(result)` is called and may return a cleanup function. To supply a custom retry button, pass `failed(button, host)`. `target` specifies the node to mark as busy.

Call `lazyDialog(card, load, render, failed?)` inside the render callback of [Box](../Box/). It immediately focuses the dialog and sets `aria-busy`. Hand the returned cleanup function to the dialog so the request is cancelled when it closes.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```
