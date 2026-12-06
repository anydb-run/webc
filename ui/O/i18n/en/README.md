# Blue Ring Section Subtitle

A lightweight section title marked with a hollow blue ring in `#0071e3`, supporting an additional control slot mounted on the right side.

## Usage Example

```js
const [setTitle, unmount] = O(section_el, 'Component Documentation')
```

## Parameters and Return Value

- `dom`: The host node for mounting
- `title`: The title text
- `rightRender(extra)`: Optional right-side slot render function, which can return a cleanup function
- Returns `[setTitle, unmount]`: The title update function and the cleanup function for unmounting
