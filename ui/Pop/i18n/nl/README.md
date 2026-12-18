# Lichte, glasachtige zwevende bubbel-tooltipcomponent

Koppelt zwevende tooltipbubbels in vier richtingen (boven, onder, links, rechts) aan het trigger-element, die soepel verschijnen bij muisover, focus of gestuurde activering.

## Gebruiksvoorbeeld

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parameters en retourwaarden

- `dom`: het hostnode waaraan de component wordt gekoppeld
- `triggerRender(trig)`: monteert de inhoud van het triggergebied en kan een opruimfunctie retourneren
- `popRender(tip)`: monteert de inhoud van de bubbel en kan een opruimfunctie retourneren
- `pos`: de uitschuifrichting; ondersteunt `'top'`, `'bottom'`, `'left'` en `'right'`, standaard `'top'`
- `cls`: extra klassenamen die aan het rootnode worden toegevoegd
- Retourneert `[setOpen, unmount]`: `setOpen(open, extra_cls)` wordt gebruikt voor gestuurd openen/sluiten en voor het toevoegen van statusklassen (zoals `'Done'`), `unmount()` voor ontkoppeling en opruimen
