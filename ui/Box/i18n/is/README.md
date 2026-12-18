# Modal gluggi（styður bakgrunnsskja、lokhnipt og lokun með Esc）

Miðstætt frostglerjað modal-flotlag sem styður sérsniðið kortainnihald, smell á bakgrunnsþekju og lokun með `Esc` flýtilykli.

## Notkunardæmi

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Tilkynning')
  $add(card, title)
  return () => {}
})
```

## Lýsing á stikum

- `render(card, boxClose)`：Setur upp gluggainnihald og getur skilað hreinsunarlukki
- `dom`：Markbútur，sjálfgefið notar `$root()`
- `cls`：Aukahlutfall sem er bætt við `.Box` rótunóðu（t.d. `Wide` breiður gluggi）
- `onClose`：Tilkynningarendurköllun eftir að gluggi er lokaður
- `closable`: Hvort leyfa á lokun með bakgrunnsþekju, lokunartakka og `Esc`; sjálfgefið `true`.
