# Lysvekta komponent for glassaktig svevende boblevarsel

Tipsboblen kan plasseres over, under, til venstre for eller til høyre for utløsende element. Den vises ved hviling med musepekeren eller ved tastaturfokus og skjules ved å klikke med musen og flytte pekeren vekk. For å holde boblen synlig eller for å interagere med innholdet, kaller du `setOpen(true)`. Når du er ferdig, kaller du `setOpen(false)` for å oppheve festingen.

## Integreringspunkter

Det kreves to renderingsfunksjoner som henholdsvis oppretter utløserområdet og bobleinnholdet. Begge kan returnere en oppryddingsfunksjon. Ved manuell styring bruker du `setOpen(true, cls)` for å åpne boblen og knytte en tilstandsstil, `setOpen(false)` for å lukke den, og `unmount()` for å frigjøre begge områdene.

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
- `pos`: Retningen boblen vises i. Understøtter `'top'`, `'bottom'`, `'left'` og `'right'`, med `'top'` som standard. Når `'start'` eller `'end'` brukes, bytter boblen automatisk side i samsvar med sidens skriftretning.
- `cls`: Ekstra klassenavn som legges til rotknuten
- Returnerer `[setOpen, unmount]`: `setOpen(open, extra_cls)` brukes til styrt aktivering/deaktivering og tilleggsstatusklasser (f.eks. `'Done'`). `unmount()` brukes til avmontering og opprydding
