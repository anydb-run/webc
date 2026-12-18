# preload module preloading

`preload(loader)` returns `[load, peek]`. Loading begins only on the first call to `load()`; concurrent calls for the same module share a single Promise. If loading fails, the next call reloads it. `peek()` synchronously returns the loaded module, or `undefined` if loading has not yet completed.

`onIntent(button, load)` preloads on pointer enter, pointer down, or keyboard focus, and returns a function that removes the listeners. It is recommended to preload only the module, then request business data after the user clicks, and use `lazyView` or `lazyDialog` to display waiting and retry states.

## Parameters and Exports

- `loadOnce(loader)` only returns the loading function, making it suitable for buttons and modals that don't need to read results synchronously. Concurrent calls share the same Promise; you can retry after a failure.
- `preload(loader)`: `loader()` returns a Promise or an awaitable module import result. `load()` returns the shared loading Promise; on failure the cache is cleared for the next retry. `peek()` returns the resolved module.
- `onIntent(el, load)`: listens for `pointerenter`, `pointerdown`, and `focus` events on `el` and calls `load()`; returns a function to unsubscribe. Event-triggered calls ignore load errors; an explicit load can still call `load()` again and handle errors.
