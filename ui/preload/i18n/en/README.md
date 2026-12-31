# preload module preloading

`preload(loader)` returns `[load, peek]`. Loading begins only on the first call to `load()`; concurrent calls for the same module share a single Promise. If loading fails, the next call reloads it. `peek()` synchronously returns the loaded module, or `undefined` if loading has not yet completed.

`onIntent(button, load)` preloads on pointer enter, pointer down, or keyboard focus, and returns a function that removes the listeners. It is recommended to preload only the module, then request business data after the user clicks, and use `lazyView` or `lazyDialog` to display waiting and retry states.

## Parameters and Exports

- `loadCached(loader)` returns a loading function. The first call and concurrent calls share the same Promise. On success, it synchronously returns the cached value; on failure, it can be retried. Suitable for scenarios requiring synchronous mounting of already loaded components.
- `loadDefault(() => import('./view.js'))` caches a module's default export, suitable for on-demand view loading.
- `loadGroup(load_li)` returns a loading function that accepts an `AbortSignal`. Each call runs all tasks in parallel and returns results in their original order. If all items hit the synchronous cache, the array is returned directly; otherwise, a Promise is returned. Pass `false` or `undefined` as a placeholder for optional items.
- `isPending(value)` checks whether a result needs to be awaited.
- `loadOnce(loader)` only returns the loading function, making it suitable for buttons and modals that don't need to read results synchronously. Concurrent calls share the same Promise; you can retry after a failure.
- `preload(loader)`: `loader()` returns a Promise or an awaitable module import result. `load()` returns the shared loading Promise; on failure the cache is cleared for the next retry. `peek()` returns the resolved module.
- `onIntent(el, load)`: listens for `pointerenter`, `pointerdown`, and `focus` events on `el` and calls `load()`; returns a function to unsubscribe. Event-triggered calls ignore load errors; an explicit load can still call `load()` again and handle errors.

## Combining Modules and Data

Only cache reusable modules. On each open, language switch, or retry, read the data using the signal from the current request.

```js
const loadList = loadDefault(() => import('./list.js')),
  load = loadGroup([loadList, (signal) => readItems(signal)])

const drop = lazyView(host, load, ([list, items]) => list(host, items))
```
