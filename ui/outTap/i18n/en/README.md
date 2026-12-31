# Click Outside Listener

Monitors page click events and triggers the callback when the click target is outside the specified root node. Suitable for dismissing overlays and dropdown menus.

## Integration Essentials

Pass in the root node to protect and `fn(event)`. Clicks on the root node and within its child nodes are ignored. Call the returned unbind function when the overlay is closed, and rebind when it is reopened, to prevent a hidden overlay from continuing to respond to clicks.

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
