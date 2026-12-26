# Blue Ring Section Subtitle

A lightweight section title marked with a hollow blue ring in `#0071e3`, supporting an additional control slot mounted on the right side.

## Key Integration Points

Simply pass `O(dom, title)` to generate a section title. When you need to place an action button on the right, provide `rightRender(extra)` and return the event unbinding function to the title component for cleanup. `setTitle(text)` updates the title while preserving the right-side content.

## Usage Example

```js
const [setTitle, unmount] = O(section_el, 'Component Documentation')
```

## Parameters and Return Value

- `dom`: The host node for mounting
- `title`: The title text
- `rightRender(extra)`: Optional right-side slot render function, which can return a cleanup function
- Returns `[setTitle, unmount]`: The title update function and the cleanup function for unmounting
