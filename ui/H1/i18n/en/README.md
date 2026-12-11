# Centered Embossed Gradient Header

For a centered main title and subtitle combination at the top of a page, using `background-clip: text` and Crisp inner shadows to achieve a clear engraved texture.

## Usage example

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Minimal cross-platform component library')
```

## Parameters and return value

- `dom`: The host node to mount to
- `title`: The main title text
- `brief`: The subtitle text
- Returns `[setTitle, setBrief, unmount]`: functions for updating the title, updating the brief, and unmount cleanup
