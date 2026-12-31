# Seamless Frosted Glass Cards and Lists

Translucent glass-textured link/operation cards and adaptive grid lists. On hover, a thin arrow appears on the right, with active-state highlighting supported.

## Integration Essentials

Call `Card(dom)` to mount, then use `init(item_li, index?)` to display. When showing plain links, the browser handles navigation. Once `onPick(item, index)` is passed, a click first toggles the selected item, then hands the raw entry and its index to the callback, and the application handles navigation. Use `setActive(-1)` to clear the highlight; call `unmount()` when leaving the page.

## Usage Examples

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'One-click component copy', '/Copy']], 0)
```

## Parameters and Exports

- `Card(dom, onPick?)` returns `[init, setActive, unmount]`. Each item is `[name, brief, href?]`. When `init` omits the index, the currently valid selection is preserved.
- Named export `cardOne(dom, name, brief, href, onTap)`: mounts a single card and returns `unmount()`
- `.Card > .Name` uses a horizontal flex layout with wrapping, allowing status tags to be displayed side by side next to the title
- `.Card.Draft`: draft-state variant, featuring a dashed amber thin border and a light warm glass background, used to distinguish unpublished entries in development mode
