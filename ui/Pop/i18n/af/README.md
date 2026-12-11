# Liggewig glasagtige zwevende borrelwenkkomponent

Heg zwevende wenkborrels in vier rigtings (bo, onder, links en regs) rondom die sneller-element; hulle verskyn glad by muisoorhang, fokus of beheerde aktivering.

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
- `pos`: die rigting waarin dit verskyn; ondersteun `'top'`, `'bottom'`, `'left'` en `'right'`, met `'top'` as verstek
- `cls`: bykomende klassenaam wat by die wortelknoop gevoeg word
- Gee `[setOpen, unmount]` terug: `setOpen(open, extra_cls)` word gebruik vir beheerde oopmaak en toemaak en om bykomende statusklasse (soos `'Done'`) by te voeg; `unmount()` word gebruik vir ontkoppeling en opruiming
