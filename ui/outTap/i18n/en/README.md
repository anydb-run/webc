# Click Outside Listener

Monitors page click events and triggers the callback when the click target is outside the specified root node. Suitable for dismissing overlays and dropdown menus.

## Usage Example

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Parameters and Return Value

- `root`: The boundary container node; clicks inside it will not trigger the callback
- `fn(event)`: The callback function triggered when clicking outside the area
- Returns a cleanup function to remove the global click listener
