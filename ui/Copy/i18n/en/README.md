# One-click copy button component (with success status prompt and auto-reset)

A cross-platform copy control that runs on both Web and Lynx using the same set of functional primitives.

## Usage example

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Parameter description

- `dom`: The target node to mount to
- `textGet`: A function `() => string` to read the text to be copied when clicked
- Return value: `unmount()` cleanup function, which destroys event listeners and language subscriptions
