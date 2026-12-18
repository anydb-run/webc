# Centered Embossed Gradient Header

For a centered main title and subtitle combination at the top of a page, using `background-clip: text` and Crisp inner shadows to achieve a clear engraved texture.

## Integration Highlights

After mounting, call `init(title, brief?)` to synchronously set the title and subtitle. Omitting the second argument clears the subtitle. When switching languages, retain the original node; call `unmount()` when the page is destroyed.

## Usage example

```js
const [init, unmount] = H1(host)
init('WebC', 'Minimal Cross-Platform Component Library')
```

## Parameters and return value

- `dom`: The host node to mount to
- `title`: The main title text
- `brief`: The subtitle text
- Returns `[init, unmount]` for updating content and unmounting the component
