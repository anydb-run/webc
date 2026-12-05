# One-click copy button with status feedback and auto-reset

Cross-platform copy trigger sharing the same functional primitives on Web and Lynx.

## Usage Example

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Parameters

- `dom`: Target container node
- `textGet`: Getter invoked on tap `() => string`
- Return value: `unmount()` cleanup closure removing listeners and subscriptions
