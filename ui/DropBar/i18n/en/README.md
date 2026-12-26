# Adaptive Icon Button Bar

Run `webc add DropBar`. The button bar displays a row of circular icons in order. When space runs out, the last position shows a triangle button; clicking it expands [DropGrid](https://webc.site/zh/ui/DropGrid). Once the container widens, additional buttons return to the inline row.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('More sign-in options', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` accepts a container, a list of `[callback, icon class]` pairs, and an optional button-bar style class. Icon styles such as `.Google > .Ico` apply to both the inline row and the panel.
- `init(title, label_li, aria_li?)` sets the screen-reader name of the expand button, the panel copy, and optional screen-reader labels for inline buttons. When the third argument is omitted, the panel copy is reused.
- `unmount()` detaches the resize listener, closes the popup, and removes the buttons.
