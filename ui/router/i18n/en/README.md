# Client-Side Routing and Page Switching

Initialize the router with four required functions. After configuring optional behaviors, call `mount(main)` to bind the main container and start intercepting in-app links.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Four Required Functions

- `routeParse(pathname, hash)` returns `[lang, out, hash, canonicalPath?]`, representing the language, page identifier, anchor, and canonical path, respectively.
- `pageLoad(lang, out, signal)` fetches page data and returns `[RT_OK, page_li, side_li?]`. Returns `[RT_NOT_FOUND, page_li]` if the page is not found, or `[RT_NET_ERR, err]` on network failure.
- `viewLoad(page_li, is_nf, signal)` loads the view module; `is_nf` indicates whether it is a 404 page.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` mounts the view and may return an unmount function for the current page.

## Optional Behaviors

- `setKeepScroll(['ui/index'])` specifies a list of page identifiers for which scroll positions should be remembered. On departure, the position is saved by path and query parameters; when returning via a regular link, it is restored immediately after the view mounts. Anchored links take priority to scroll to the target, while browser forward and back still restore the position saved on departure.
- `setSkip(prefix_li)` sets path prefixes to skip. `setHashRoute(true)` enables offline hash-based routing. `setCache(false)` and `setPrefetch(false)` disable page caching and hover prefetching, respectively.
- `setOnStart(fn)` runs `fn(url)` before a request; it may return a function that signals stopping the load. `setInitialCleanup(fn)` provides unmount logic for the initial page.
- `setOnSwap(fn)` runs `fn(page_li, side_li, route_li, is_nf, signal)` before a view is replaced. `setOnDone(fn)` runs `fn(url, canonicalPath, hash, is_nf)` on completion. `setOnError(fn)` receives `fn(url, err)` on error.

## Page Operations

`go(url, force?)` initiates navigation; `curState()` reads the current location; `cacheClear()` clears the cache. Call `unmount()` when leaving the app to abort in-flight requests, remove listeners, and unmount the current page.
