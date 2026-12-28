# One-click copy icon button component (with bubble tooltip and auto-reset)

On hover, it displays 「Copy」. After the content is written to the clipboard, it displays 「Copied」, and if the browser rejects the write, it displays 「Copy failed」. The message automatically resets after two seconds.

## Key Integration Points

Pass the function that retrieves text to `Copy(dom, textGet)`. For example, to copy the content of an input field, use `Copy(dom, () => input.value)` so the current value is only read on click. No need to remount when text changes. Call the returned unmount function when leaving the page.

## Usage example

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parameter description

- `dom`: The target node to mount to
- `textGet()`：A function that reads the text to be copied on each click, must return a string
- Return value: `unmount()` cleanup function that destroys events, timers, and language subscriptions
