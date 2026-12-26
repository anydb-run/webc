# Girêdana herdûalî ya depokirina herêmî bi rewşa rûpelê re

Di gerokê de rêzeyekê bi navê mifteyê ve girêdin. Ji bo xwendin û nivîsandina localStorageê [store](https://webc.site/zh/ui/store), ji bo hevahengkirina nimûneyên heman rûpelê [rx](https://webc.site/zh/ui/rx), û ji parvekirina guhdarîkirina storageê di navbera taban de [dom](https://webc.site/zh/ui/dom) tê bikaranîn.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` navê mifteyekê ya nevala û fonksiyona nûvekirinê werdigire. Di girêdana yekem de `apply(value)` yekser tê gazîkirin. Heke tomar tune be an depokirin neberdest be, rêzeyekê vala tê derbaskirin.
- `save(value)` rêzeyê dinivîse û girêdanên din ên bi heman navî agahdar dike, lê berxudana aliyê destpêker nayê kirin. Heke nirx dubare be, agahdarî nayê kirin. Dema guhertin an jêbirina tomaran di navbera taban de pêk tê, ew mifte ji nû ve tê xwendin.
- Ji bo qadên cuda navên mifteyên cuda bi kar bînin. Heke depokirin neberdest be jî, nimûneyên li ser rûpela niha hatine girêdan dikarin hevaheng bimînin.
- `unbind()` girêdanê betal dike û fonksiyona nivîsandina ku vê carê hatiye vegerandin ji kar radike. Dikare gelek caran bê gazîkirin.
