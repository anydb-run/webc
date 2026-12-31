# Lightweight virtual overlay scrollbar container

Hide the native scrollbar and draw floating draggable sliders on both horizontal and vertical axes.

## Key Integration Points

First, provide the host with a scrollable height or width, then attach child content to the returned `inner`. Call `sync()` to update the scrollbar after asynchronously inserting or removing content, or after a hidden-to-visible transition. When unmounting, clean up child content first, then call `unmount()`.

## Usage Example

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parameters and Return Values

- `dom`: Outer host node with fixed height or width
- `axis`: Scroll direction, `'v'` (vertical) or `'h'` (horizontal)
- `cls` is an additional style class name. Vertical lists with indeterminate height, such as dropdowns, can use `Scroll(container, 'v', 'Fit')` and set `max-height` on the scroll component's root node `.Scroll.V.Fit`. When content is minimal, the height shrinks to fit; once it exceeds the limit, space is automatically reserved for the scrollbar.
- Returns `[inner, sync, unmount]`: the content container, the function to recalculate dimensions, and the destruction function
- When you need to listen for scrolling, positioning, or resetting, use the named export `scrollView(inner)` to get the actual scroll node.
