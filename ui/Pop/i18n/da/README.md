# Letvægtskomponent til flydende boblemeddelelser i glasstil

Tip-boblen kan placeres over, under, til venstre for eller til højre for det udløsende element. Den vises ved mouse-hover eller tastaturfokusering og skjules ved at klikke med musen og flytte markøren væk. Hvis boblen skal holdes synlig eller det er nødvendigt at interagere med indholdet, kaldes `setOpen(true)`, og når den ikke længere skal fastholdes, kaldes `setOpen(false)` for at frigive den.

## Vigtige implementeringspunkter

Der kræves to renderingsfunktioner, som henholdsvis opretter udløserområdet og boblens indhold. Begge kan returnere en oprydningsfunktion. Ved manuel styring bruges `setOpen(true, cls)` til at åbne boblen og tilknytte statusstilen, `setOpen(false)` til at lukke den og `unmount()` til at frigive begge områder.

## Brugseksempel

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parametre og returværdier

- `dom`: Værtnoden, hvor komponenten monteres
- `triggerRender(trig)`: Monterer indholdet i udløserområdet og kan returnere en oprydningsfunktion
- `popRender(tip)`: Monterer indholdet i boblen og kan returnere en oprydningsfunktion
- `pos`: Pop-op-retning; understøtter `'top'`, `'bottom'`, `'left'` og `'right'` med `'top'` som standard. Når `'start'` eller `'end'` bruges, skifter boblen automatisk side i overensstemmelse med sidens skriftretning.
- `cls`: Yderligere klassenavn, der føjes til rodnoden
- Returnerer `[setOpen, unmount]`: `setOpen(open, extra_cls)` bruges til styret aktivering/deaktivering og til at føje statusklasser til (f.eks. `'Done'`), mens `unmount()` bruges til afinstallation og oprydning
