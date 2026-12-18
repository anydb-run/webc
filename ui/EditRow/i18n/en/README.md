# Edit and save on the original line

The left side displays the field name and current value; for empty values, only the field name is shown. Click the pencil to expand the form, press Enter to save, or press Esc to cancel. Field validation is handled by [Input](https://webc.site/zh/ui/Input). If submission is rejected or an exception occurs, a prompt appears above the action buttons, and the draft is retained for retrying.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('City')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Current city', 'Please enter a city name')
```

- `EditRow(dom, value, editor, onSaved?, render?)` accepts the current string and the editor. By default, it displays the content as text, but you can also use `render(dom, value)` to display avatars or other content, returning an optional cleanup function.
- `editor(form, value)` returns `[firstInput, submit, unmount]`. Call `submit()` to submit; on success, it returns a new display string, on rejection it returns `null`, and exceptions are thrown directly. Asynchronous submission is supported, with input retained after failure.
- `init(title, invalid?, action?)` updates the field name, rejection prompt, and icon prompt while preserving the content being edited. External buttons can also call `start(button)` to begin editing.
- On success, `onSaved(value)` is called. Call `unmount()` to clean up the form and display content; submitted saves will still notify the caller.

## Use the display row and form independently

- `editLine(dom, onEdit, pos?)` returns a display row. Call `init(title, value, action)` to update the text. The `leading` on the left can be used to mount an avatar, and `current` displays the current value. The pencil uses [Pop](https://webc.site/zh/ui/Pop) to show action hints, positioned on the left by default. Clicking the pencil calls `onEdit`, and leaving the page calls `unmount()`.
- `editForm(dom, editor, value, onSaved, onCancel)` mounts a form within the specified container and returns `[init, unmount]`. Call `init(invalid)` to set the rejection prompt. The editor can accept a third parameter for the save button, which can be set to `disabled` before the content is ready.
- When only a single line of short text needs to be modified, you can directly use [InlineEdit](https://webc.site/zh/ui/InlineEdit).
