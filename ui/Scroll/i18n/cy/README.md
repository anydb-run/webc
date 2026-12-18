# Cynhwysydd bar sgrolio troshaen rhithiol ysgafn

Cuddio'r bar sgrolio brodorol a llunio llithrydd arnofiol y gellir ei lusgo ar y ddwy echelin fertigol a llorweddol.

## Enghraifft o ddefnydd

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Paramedrau a gwerthoedd dychwelyd

- Nôd gwesteiwr allanol â uchder neu led penodol
- `axis`：cyfeiriad y sgorrio, `'v'` (fertigol) neu `'h'` (llorweddol)
- `cls`：Ychwanegwch enw dosbarth arddulliol
- Dychwylir `[inner, sync, unmount]`：cynhwysydd cynnwys, ffwythiant ailgyfrifo maint a ffwythiad dinistrio
