# Létt glerkennt fljótandi blettatilkynningareining

Hintabubblan má staðsetja ofan við, neðan við, til vinstri við eða til hægri við hnattrunarefnið. Hún birtist við mýsunnið eða lyklaborðsfókús og hverfur þegar mýssin er smellt og fjarlægð. Ef þarf að halda bubblunni sýnilegri eða hafa samskipti við efni hennar skal kalla `setOpen(true)` og, þegar lokið er, kalla `setOpen(false)` til að hætta fastunina.

## Lykilatriði við inntengingu

Þarf tvö vörpunarfylki sem hvert um sig býr til hnattrunarsvæði og efni bubblunnar. Báð geta skilað hreinsunarfylki. Við handstýringu skal nota `setOpen(true, cls)` til að opna og bæta við ástandsstíl, `setOpen(false)` til að loka og `unmount()` til að losa bæði svæðin.

## Notkunardæmi

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Stiklar og afturkallsgildi

- `dom`: Hýsisnótan sem festingargerðin tengist
- `triggerRender(trig)`: Festir innihald virkjunarsvæðisins og getur skilað hreinsifalli
- `popRender(tip)`: Festir innihald blettatilkynningarinnar og getur skilað hreinsifalli
- `pos`: Birtstefna, styður `'top'`, `'bottom'`, `'left'` og `'right'`, með `'top'` sem sjálfgefinu gildi. Þegar `'start'` eða `'end'` er notað skiptir bubblan sjálfkrafa um hlið eftir skrifstefnu síðunnar.
- `cls`: Viðbótarflokkur festur við rótarnótuna
- Skilar `[setOpen, unmount]`: `setOpen(open, extra_cls)` er notað til stýrðrar birtu og viðbótarstöðuflokkum (t.d. `'Done'`), `unmount()` er notað til að fjarlægja og hreinsa
