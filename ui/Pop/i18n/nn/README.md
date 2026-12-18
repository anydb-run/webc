# Lettvekta glasaktig flytande boblevarsel-komponent

Monterer flytande varselboblar i fire retningar (over, under, til venstre og til høgre) rundt utløysar-elementet, og dei visast jamt fram ved svev, fokus eller styrt aktivering.

## Bruksempel

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parametrar og returverdiar

- `dom`：Vertsnoden for montering
- `triggerRender(trig)`：Monterer innhaldet i utløysarområdet og kan returnere ein oppryddingsfunksjon
- `popRender(tip)`：Monterer innhaldet i bobla og kan returnere ein oppryddingsfunksjon
- `pos`：Retninga for utvisinga, støttar `'top'`, `'bottom'`, `'left'`, `'right'`, standard `'top'`
- `cls`：Ytterlegare klassenamn som lagast på rotnoden
- Returnerer `[setOpen, unmount]`：`setOpen(open, extra_cls)` blir brukt for styrt aktivering og for å leggje til statusklassar (til dømes `'Done'`), medan `unmount()` blir brukt til avmontering og opprydding
