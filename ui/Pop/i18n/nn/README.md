# Lettvekta glasaktig flytande boblevarsel-komponent

Tipsbobla kan plasserast over, under, til venstre eller til høgre for elementet som utløyser henne. Ho blir vist når markøren står over elementet eller når elementet har tastaturfokus, og kan skjulast ved å klikke med musa og flytte markøren bort. Når bobla må vere synleg eller når brukaren skal samhandle med innhaldet, kallar ein `setOpen(true)`, og når ein er ferdig, kallar ein `setOpen(false)` for å fjerne fastlåsinga.

## Viktige punkt ved tilknyting

Det krevst to renderingsfunksjonar: éin opprettar triggarammet og den andre bobleinnhaldet. Begge kan returnere ein opprydningsfunksjon. Ved manuell kontroll opnar ein med `setOpen(true, cls)` og legg til statusstil, `setOpen(false)` stengjer, og `unmount()` frigjer begge områda.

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
- `pos`：Retning for utbrot, støttar `'top'`、`'bottom'`、`'left'`、`'right'`, standard er `'top'`. Når `'start'` eller `'end'` blir brukt, skiftar bobla automatisk side i samsvar med skriftretninga til sida.
- `cls`：Ytterlegare klassenamn som lagast på rotnoden
- Returnerer `[setOpen, unmount]`：`setOpen(open, extra_cls)` blir brukt for styrt aktivering og for å leggje til statusklassar (til dømes `'Done'`), medan `unmount()` blir brukt til avmontering og opprydding
