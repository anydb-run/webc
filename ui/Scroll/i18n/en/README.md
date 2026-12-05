# Lightweight dual-end virtual overlay scrollbar container

Hide native scrollbars and draw floating draggable sliders on both vertical and horizontal axes, compatible with Web and Lynx `scroll-view`.

## Usage Example

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parameters and Return Values

- `dom`: Outer host node with fixed height or width
- `axis`: Scroll direction, `'v'` (vertical) or `'h'` (horizontal)
- `cls`: Additional style class name
- Returns `[inner, unmount, sync]`: content container, teardown function, and size recalculation function
