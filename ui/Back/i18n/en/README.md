# Circular frosted glass back button

A circular frosted glass back button that matches the specifications of global tool buttons, supporting link navigation and custom click callbacks.

## Key Integration Points

Just pass `Back(dom, href)` for links. When integrating with a router, also pass `onTap(event)`; the component will prevent the link's default navigation, and the callback determines the destination. Use an empty address for plain buttons. Call the returned unmount function when removing navigation.

## Usage example

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parameters and return value

- `dom`: The host node to mount to
- `href`: The navigation link address, defaulting to `'/'`; an empty string renders it as a clickable button
- `onTap(e)`: Optional click callback
- Return value: `unmount()` cleanup function, which removes the node and releases event and language subscriptions
