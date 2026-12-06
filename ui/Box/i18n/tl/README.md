# Modal pop-up (suporta sa mask, close button, at pagsara gamit ang Esc)

Isang nakasentro na frosted glass modal overlay na sumusuporta sa custom na nilalaman ng card, pag-click sa mask, at pagsara gamit ang shortcut key na `Esc`.

## Halimbawa ng paggamit

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Nilalaman ng pahiwatig')
  $add(card, title)
  return () => {}
})
```

## Paliwanag ng mga parameter

- `render(card, boxClose)`：I-mount ang content ng popup at maaaring mag-return ng cleanup closure
- `dom`：Target container para sa mounting, default na ginagamit ang `$root()`
- Karagdagang class name na idinaragdag sa root node na `.Box` (hal. `Wide` para sa malapad na pop-up)
- `onClose`：Callback para sa notification pagkatapos magsara ang popup
- `closable`: Kung pinapayagan ang pagsara sa pamamagitan ng mask, close button, at `Esc`, default ay `true`
