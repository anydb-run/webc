# Modal popup (understøtter overlay, lukkeknap og lukning med Esc)

Centeret modal-overlay med frostet glas-effekt, der understøtter brugerdefineret kortindhold, lukning ved klik på overlayet samt `Esc`-genvej.

## Brugseksempel

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Vejledningsindhold')
  $add(card, title)
  return () => {}
})
```

## Parameterbeskrivelse

- `render(card, boxClose)`: Monter popup-indholdet og returner eventuelt en opryddelses-closure
- `dom`: Monteringscontainer; standardværdien er `$root()`
- `cls`: Yderligere klasser, der føjes til rodnodens `.Box` (f.eks. `Wide` for en bred popup)
- `onClose`: Callback, der udløses efter lukning af popuppen
- `closable`: Om lukning via overlay, lukkeknapp og `Esc` er tilladt. Standard: `true`
