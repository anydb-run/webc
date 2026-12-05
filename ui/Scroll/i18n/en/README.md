# Lightweight cross-platform virtual overlay scrollbar

Hides native scrollbars and renders hover/drag overlay thumbs on Web and Lynx `scroll-view`.

## Usage Example

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parameters & Return

- `dom`: Bounded scroll host container
- `axis`: Scroll axis `'v'` (vertical) or `'h'` (horizontal)
- `cls`: Optional extra root class name
- Returns `[inner, unmount, sync]`: Content container, cleanup closure, and layout sync helper
