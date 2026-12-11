# Lightweight virtual overlay scrollbar container

Hide the native scrollbar and draw floating draggable sliders on both horizontal and vertical axes.

## Usage Example

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parameters and Return Values

- `dom`: Outer host node with fixed height or width
- `axis`: Scroll direction, `'v'` (vertical) or `'h'` (horizontal)
- `cls`: Additional style class name
- Returns `[inner, sync, unmount]`: the content container, the function to recalculate dimensions, and the destruction function
