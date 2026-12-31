# Edit a single line of text in place

Suitable for short text such as usernames and nicknames. Click the pencil icon or double-click the current value, and an input field will replace the displayed line with the original text selected. Press Enter or click the checkmark to save; press Esc or click the cross to cancel. Moving focus away will keep the draft.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('username', 'This username is already taken')
```

- `rename(value)` receives the text with leading and trailing whitespace trimmed. A successful save returns `1`, rejection returns `0`, and network errors are thrown directly. Asynchronous returns are supported.
- Blank content cannot be submitted. If the content is unchanged, the field is collapsed immediately. If saving fails, the input is retained and can be retried after modification. The optional `onSaved(value)` is called only when an actual change succeeds.
- The last parameter is the native input field's `autocomplete`, which defaults to `off`.
- `init(title, invalid?)` updates the label and rejection message. It can be called again when switching languages; the current input remains unchanged.
- An external button can call `start()` to begin editing. Call `unmount()` when leaving the page.

When submitting multiple input fields together, you can use `editForm` from [EditRow](https://webc.site/zh/ui/EditRow) to mount a form on a separate page.
