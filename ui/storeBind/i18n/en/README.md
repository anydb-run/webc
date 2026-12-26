# Two-Way Binding Between Local Storage and Page State

Binds strings by key name in the browser. Reuses [store](https://webc.site/zh/ui/store) to read and write localStorage, [rx](https://webc.site/zh/ui/rx) to sync instances on the same page, and [dom](https://webc.site/zh/ui/dom) to share cross-tab storage listeners.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` takes a non-empty key name and an update function. On initial binding, `apply(value)` is called immediately. An empty string is passed when no record exists or storage is unavailable.
- `save(value)` writes the string and notifies other bindings with the same key name, without writing back to the caller. Duplicate values are not notified. When a record is modified or cleared in another tab, the key is re-read.
- Different fields use different key names. Even when storage is unavailable, mounted instances on the current page can still be synced.
- `unbind()` unbinds and deactivates the write function returned by this call. It can be called repeatedly.
