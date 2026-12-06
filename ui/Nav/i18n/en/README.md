# Transparent floating sticky-top navigation bar

A transparent, borderless navigation bar with slots on both sides, supporting automatic collapse on scroll-down and re-appearance on scroll-up within the scroll container.

## Usage example

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Parameters and return values

- `dom`: The host node to mount onto
- `scroll_view`: Optional scroll container to observe; when provided, enables collapse on scroll-down and display on scroll-up
- Returns `[left, right, unmount]`: Left and right slot containers, and the unmount cleanup function
