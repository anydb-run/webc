# Global Command Palette Search Component

A circular frosted glass search button paired with a pop-up filter panel, supporting the `/` and `Cmd+K` shortcuts, keyboard up/down navigation, and adaptive layout for mobile soft keyboards.

## Usage Example

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'One-click copy component', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Parameters and Exports

- Default export `Search(dom, listGet, pop_dom, onPick)`: mounts the search button and global shortcuts, returns `unmount()`
- Named export `searchOpen(pop_dom, listGet, onPick, onClose)`: directly opens the search panel and returns a close function
- `listGet`: supports an array or a sync/async function that returns a list of `[name, brief, href?]`
