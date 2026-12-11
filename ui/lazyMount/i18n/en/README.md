# Asynchronous Module Mounting and Retry Loader

A pure JS asynchronous sandbox mounting tool that automatically displays a pure CSS [Load](../Load/) loading animation during mounting, handles race condition cancellation, error capture, and retry button rendering for dynamic `import()` calls, and automatically reclaims the lifecycle of child modules upon unmounting.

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
