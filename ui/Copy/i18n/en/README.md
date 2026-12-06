# One-click copy icon button component (with bubble tooltip and auto-reset)

A compact icon copy control that shows a floating bubble tooltip on hover or click and auto-resets after two seconds.

## Usage example

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parameter description

- `dom`: The target node to mount to
- `textGet`: The string to copy, or a function that reads text `() => string`
- Return value: `unmount()` cleanup function that destroys events, timers, and language subscriptions
