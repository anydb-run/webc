# Wait for user confirmation before executing the action

Use this for operations that require a second confirmation, such as refreshing tokens or deleting records. Clicking Confirm returns `true`; canceling, pressing Esc, clicking the overlay, or the close button below all return `false`. After the dialog closes and focus is restored, the caller decides whether to send the request.

```js
if (await Confirm('Refresh token?')) await refresh()
```

## Name Buttons by Action

```js
const accepted = await Confirm(
  'Delete token?',
  'This cannot be undone. The associated app will lose access.',
  'Delete token',
  'Keep'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` returns `Promise<boolean>`. Title is required; detail is hidden by default, and buttons show "Confirm" and "Cancel" by default.
- All copy is rendered as plain text. On open, focus lands on the cancel button; Tab moves between buttons, and Enter or Space triggers the focused action.
- Each call waits independently. When dialogs are stacked, Esc only dismisses the topmost one.

## Update Copy and Early Dismissal

```js
const [result, init, close] = confirmOpen('Delete token?')
init('Delete token?', 'This cannot be undone.', 'Delete', 'Keep')
```

- Call `init(title, detail?, accept?, cancel?)` inside the page's `$i18n` callback to update copy in place while preserving focus. Default button labels update with the locale.
- Call `close()` on page unload to cancel only the current confirmation; calling it repeatedly has no effect. The return value of `await result` matches that of `await Confirm(...)`.
- When customizing the [Box](https://webc.site/zh/ui/Box) layout, `confirmMount(card, done)` returns `[init, unmount]`. Clicking a button calls `done(true)` or `done(false)`; the outer layer manages closing and unmounting.
