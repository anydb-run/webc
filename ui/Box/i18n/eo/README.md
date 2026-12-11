# Moda popa panelo (subtenante ŝirmilon, fermobutonon kaj Esc-fermon)

Centrita modala ŝvebanta tavolo kun malklara vitro-efiko, kiu subtenas personecigeblan kartenhavon, fermadon per klako sur la kovrilo kaj per la klavkombino `Esc`.

## Uza ekzemplo

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Averta enhavo')
  $add(card, title)
  return () => {}
})
```

## Priskribo de parametroj

- `render(card, boxClose)`: Instali la enhavon de la popa panelo kaj eventuale revenigi purigan fermaĵon
- `dom`: La celo por instalo, defaŭte uzas `$root()`
- `cls`: Aldona klasonomo al la radnodo `.Box` (kiel `Wide` por larĝa panelo)
- `onClose`: Sciiga kallongo post la fermo de la panelo
- `closable`: Ĉu permesi fermadon per la kovrilo, la ferma butono kaj la klavkombino `Esc`; defaŭlte `true`
