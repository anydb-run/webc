# Liggewig glasagtige zwevende borrelwenkkomponent

Die opmerkingsborrel kan bo, onder, links of regs van die element wat dit aktiveer, geplaas word. Dit word vertoon wanneer die muis daaroor beweeg of die sleutelbordfokus daarop is, en kan weggesteek word deur met die muis te klik en dan weg te beweeg. Om die borrel sigbaar te hou of met die inhoud te interaksie te hê, roep `setOpen(true)` aan; roep `setOpen(false)` aan om die vaste posisie te ontkoppel.

## Belangrike punte vir integrasie

Twee renderfunksies is nodig om onderskeidelik die aktiveerarea en die borrelinhoud te skep. Albei kan 'n skoonmaakfunksie teruggee. By handmatige beheer: gebruik `setOpen(true, cls)` om oop te maak en die statusstyl toe te voeg, `setOpen(false)` om toe te maak, en `unmount()` om albei areas vry te stel.

## Gebruiksvoorbeeld

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parameters en terugvoerwaardes

- `dom`: gasherelement waaraan dit geheg word
- `triggerRender(trig)`: heg inhoud aan die snellergebied en kan ’n opruimfunksie teruggee
- `popRender(tip)`: heg inhoud aan die borrel en kan ’n opruimfunksie teruggee
- `pos`: Die rigting waarin die borrel verskyn; ondersteun `'top'`, `'bottom'`, `'left'` en `'right'`, met `'top'` as verstek. Wanneer `'start'` of `'end'` gebruik word, skakel die borrel outomaties van kant volgens die skrifrigting van die bladsy.
- `cls`: bykomende klassenaam wat by die wortelknoop gevoeg word
- Gee `[setOpen, unmount]` terug: `setOpen(open, extra_cls)` word gebruik vir beheerde oopmaak en toemaak en om bykomende statusklasse (soos `'Done'`) by te voeg; `unmount()` word gebruik vir ontkoppeling en opruiming
