# Circular frosted glass back button

A circular frosted glass back button that matches the specifications of global tool buttons, supporting link navigation and custom click callbacks.

## Usage example

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parameters and return value

- `dom`: The host node to mount to
- `href`: The navigation link address, defaulting to `'/'`; an empty string renders it as a clickable button
- `onTap(e)`: Optional click callback
- Return value: `unmount()` cleanup function, which removes the node and releases event and language subscriptions
