# Léttur gildur yfirlagshólf fyrir rúllustiku

Dular innbyggða rúllustiku og teiknar flotandi, dreganlegan skrunhnapp í lárétt og lóðrétt.

## Notkunardæmi

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Stiklar og endurgildi

- `dom`: Ytri geymsluhnútur með föstu hæð eða breidd
- `axis`: Skrunstefna, `'v'` (lodrétt) eða `'h'` (lárétt)
- `cls`: Auka stílaflokkur
- Returnar `[inner, sync, unmount]`: innihaldsgáma, fall til að endurreikna stærð og eyðingarfall
