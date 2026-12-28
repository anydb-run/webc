# Toggle a setting

Click the text, click the switch, or focus it and press Space to toggle the setting. The switch uses a native checkbox and supports form submission, reset, and keyboard operation.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Existing avatar')
```

- `Switch(dom, checked, onChange)` is off by default. When the user toggles it, the optional `onChange(checked)` is called with a boolean value.
- `init(text)` sets the visible label and screen-reader name. It can be called again when switching languages; the switch state remains unchanged.
- Use `input.checked` to read or set the state. Assigning a value in code does not trigger the callback. Setting `input.disabled = true` temporarily disables the switch.
- Call `unmount()` to remove the node and event listeners.
