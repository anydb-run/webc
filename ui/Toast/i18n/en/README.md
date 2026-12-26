# Stacked Lightweight Toast Notifications (Normal & Error States)

Displays a message bar that can be manually closed or automatically disappears, stacked in the top-right corner of the screen.

## Key Integration Points

For a single line of text, use `toast(msg)` or `toastErr(msg)`. For embedded actions, use `toastRender(render)`; `render(body, close)` can return a cleanup function. For persistent toasts, set the timeout to 0 and save the returned close function to invoke when the task completes.

## Usage Example

```js
toast('Changes saved', 3)
toastRender((body, close) => {
  body.textContent = 'Custom content'
  close()
})
toastErr('Network request failed')
```

## Parameters & Exports

- `toast(msg, timeout_s = 5, dom = null)`: Displays a plain-text toast and returns a `close()` function to dismiss it; when `timeout_s = 0`, it does not close automatically
- `toastRender(render, timeout_s = 5, dom = null)`: `render(body, close)` customizes the content and returns a cleanup function
- `toastErr(msg, timeout_s = 5, dom = null)`: Shares the same underlying implementation; displays a red error-styled text toast
- Default export is the same as `toast`
