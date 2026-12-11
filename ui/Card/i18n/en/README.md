# Seamless Frosted Glass Cards and Lists

Translucent glass-textured link/operation cards and adaptive grid lists. On hover, a thin arrow appears on the right, with active-state highlighting supported.

## Usage Examples

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Copy', 'One-click component copy', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parameters and Exports

- Default export `Card(dom, item_li, onPick)`: mounts a card grid where each item is `[name, brief, href?]`, returning `[setList, setActive, unmount]`
- Named export `cardOne(dom, name, brief, href, onTap)`: mounts a single card and returns `unmount()`
