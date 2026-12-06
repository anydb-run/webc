# Lysvekta komponent for glassaktig svevende boblevarsel

Monterer svevende boblevarsel over, under, til venstre og høyre for utløseret. Boblene vises jevnt ved mouseover, fokus eller styrt aktivering.

## Brukseksempel

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parametere og returverdier

- `dom`: Vertsnoden for montering
- `triggerRender(trig)`: Monterer innholdet i utløserområdet og kan returnere en oppryddingsfunksjon
- `popRender(tip)`: Monterer innholdet i boblen og kan returnere en oppryddingsfunksjon
- `pos`: Retningen boblen vises i. Støtter `'top'`, `'bottom'`, `'left'` og `'right'`. Standardverdi er `'top'`
- `cls`: Ekstra klassenavn som legges til rotknuten
- Returnerer `[setOpen, unmount]`: `setOpen(open, extra_cls)` brukes til styrt aktivering/deaktivering og tilleggsstatusklasser (f.eks. `'Done'`). `unmount()` brukes til avmontering og opprydding
