# Modal Dialog (supports overlay, close button, and closing via Esc)

The modal is displayed in the center, with customizable card content. Click the circular close button below the card or the overlay to dismiss it. When multiple modals are stacked, pressing `Esc` closes only the topmost one.

## Embedded card

Call `boxCard(cls?)` to create a card that shares the same appearance as a popup. Insert it into the page with `$add(dom, card)`; the content is mounted by the caller. Embedded cards have no overlay, close button, or keyboard listeners, making them suitable for form previews.

## Bound popups

- [Confirm](https://webc.site/zh/ui/Confirm) Wait for user confirmation via `await Confirm(title, description)`.
- [BoxMd](https://webc.site/zh/ui/BoxMd) displays a Markdown document via `await BoxMd(url)`.
- [Auth](https://webc.site/zh/ui/Auth) initializes account management, registers login methods as needed, and then directly calls `await authOpen()`.
- [Captcha](https://webc.site/zh/ui/Captcha) uses `const [, open] = init(load, submit)`, then calls `await open()`.
- [I18n](https://webc.site/zh/ui/I18n) and [Search](https://webc.site/zh/ui/Search) provide `i18nOpen` and `searchOpen` respectively, returning a manual close function when called.

## Waiting for user interaction

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Confirm'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)` calls `done()` to indicate approval and returns `true`. The overlay, close button, Esc, or abort signal all return `false`. On close, it first unmounts the content, restores the original focus, then ends the wait.

## Managing Dialogs and Results

- `boxDialog(render, cls, dom?)` returns `[result, close]`. Call `done(value)` to resolve the dialog and return the business result; call `close()` to dismiss, in which case `await result` yields `false`.
- `boxScope(dialog)` returns `[open, dismiss]`. `await open(...args)` waits for the result. Calling `dismiss()` when the owning page unmounts only closes dialogs opened by this page; already-submitted business operations continue to execute.

## Manual close control

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Tip content')
  $add(card, title)
  return () => {}
})
```

## Parameters

- The default export `Box(render, dom?, cls?, onClose?, closable?)` returns a manual close function `close()`.
- `render(card, boxClose)`: Mounts the dialog content and may return a cleanup function
- `dom`: Target container to mount into, defaults to `$root()`
- `cls`: Additional class name appended to the root `.Box` node (e.g., `Wide` for a wide dialog)
- `onClose`: Callback notified after the dialog is closed
- `closable`: Whether to allow closing via the mask, close button, and `Esc`. Default is `true`
