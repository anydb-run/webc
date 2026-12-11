# Modal Dialog (supports overlay, close button, and closing via Esc)

A centered frosted-glass modal overlay that supports custom card content, closing via mask click, and the `Esc` shortcut.

## Usage Example

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Tip content')
  $add(card, title)
  return () => {}
})
```

## Parameters

- `render(card, boxClose)`: Mounts the dialog content and may return a cleanup function
- `dom`: Target container to mount into, defaults to `$root()`
- `cls`: Additional class name appended to the root `.Box` node (e.g., `Wide` for a wide dialog)
- `onClose`: Callback notified after the dialog is closed
- `closable`: Whether to allow closing via the mask, close button, and `Esc`. Default is `true`
