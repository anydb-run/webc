# Light-themed code display container with one-click copy

Code blocks and single-line command boxes with a light micro-gradient glass aesthetic, featuring a built-in `Copy` icon button.

## Key Integration Points

Use `Code(dom, text)` when displaying only a text snippet. The language identifier and inline mode can be omitted. When the command changes, call `setText(next)` directly; the copy button will pick up the updated content. To remove the code block, call `unmount()` to also clean up the copy interaction.

## Usage examples

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parameters and return values

- `dom`: The host node to mount to
- `text`: Initial code string, which is later updated in place via `setText(text)`
- `lang`: Optional language identifier
- `inline`: Whether to enable the compact single-line command mode, default `false`
- Returns `[setText, unmount]`: The content update function and the unmount/cleanup function
- When a code node already exists, use the named export `codeCopy(root, code)` to add a copy button to the container. Calling the returned cleanup function removes the button while preserving the original code.
