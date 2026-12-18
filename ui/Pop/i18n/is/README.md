# Létt glerkennt fljótandi blettatilkynningareining

Festir fljótandi blettatilkynningar í fjórar áttir (ofan, neðan, vinstri, hægra) um virkjunareininguna; birtast mjúklega við yfirferð, fókus eða stýrða virkjun.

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
- `pos`: Átt blettatilkynningarinnar; styður `'top'`, `'bottom'`, `'left'` og `'right'`, sjálfgefið `'top'`
- `cls`: Viðbótarflokkur festur við rótarnótuna
- Skilar `[setOpen, unmount]`: `setOpen(open, extra_cls)` er notað til stýrðrar birtu og viðbótarstöðuflokkum (t.d. `'Done'`), `unmount()` er notað til að fjarlægja og hreinsa
