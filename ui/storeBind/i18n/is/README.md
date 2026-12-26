# Tvíhliða binding milli staðbundinnar geymslu og ástands síðunnar

Í vafranum bindurðu strengi við lykilnöfn. Endurnýta má [store](https://webc.site/zh/ui/store) til að lesa og skrifa í localStorage, [rx](https://webc.site/zh/ui/rx) til að samstilla innsýni á sömu síðu og [dom](https://webc.site/zh/ui/dom) til að deila storage-hlustun milli flipa.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` tekur ótóm lykilnafn og uppfærslufall. Við fyrstu bindingu er `apply(value)` kallað tafarlaust. Ef engin uppteka er til eða geymslan er óaðgengileg er tómur strengur sendur.
- `save(value)` skrifar strenginn og tilkynnir öðrum bindingum með sama nafni, en skrifar ekki aftur til þess sem kallaði. Endurtekið gildi sendir enga tilkynningu. Þegar breyting eða eyðing fer fram milli flipa er lykillinn lesinn aftur.
- Mismunandi svið nota mismunandi lykilnöfn. Þegar geymslan er óaðgengileg er enn hægt að samstilla þau innsýni sem eru fest á núverandi síðu.
- `unbind()` afléttar bindingunni og slökkvar á skrifafallinu sem þetta skilur aftur. Hægt er að kalla það ítrekað.
