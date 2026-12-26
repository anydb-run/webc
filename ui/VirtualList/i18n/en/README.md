# VirtualList

Works with `Scroll` to render long lists by visible range, supporting wrapping and fixed-height grid rows. The demo contains ten thousand records.

`VirtualList(view, list, estimate, render, grid = false)` returns `{ init, reveal, unmount }`.

- `view` is passed `scrollView(inner)`, and `list` is the element that holds the items, usually `inner` itself.
- `estimate` is the estimated height per row in pixels, excluding grid gaps. For multi-column grids, pass `grid = true`.
- `render(start, end)` synchronously updates the direct child elements; the range includes the start and excludes the end. On click, add `start` to the local index.
- `init(count)` resets the position after data changes. With up to 32 items, all are rendered directly.
- `reveal(index, block)` scrolls to the specified item; by default it scrolls only the necessary distance, or you can pass `'center'` to center it.
- `unmount()` removes listeners and restores placeholder styles; the list's child elements are managed by the caller.
