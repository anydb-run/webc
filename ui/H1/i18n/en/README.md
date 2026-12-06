# Centered metallic gradient title header

A centered main title and subtitle combination for the top of a page, featuring a subtle metallic gradient and light-weight brief typography.

## Usage example

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Minimal cross-platform component library')
```

## Parameters and return value

- `dom`: The host node to mount to
- `title`: The main title text
- `brief`: The subtitle text
- Returns `[setTitle, setBrief, unmount]`: functions for updating the title, updating the brief, and unmount cleanup
