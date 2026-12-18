# Letvægtskomponent til flydende boblemeddelelser i glasstil

Monterer flydende meddelelsesbobler i de fire retninger – op, ned, venstre og højre – omkring det udløsende element. Boblerne vises glat ved hover, fokus eller styret aktivering.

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
- `pos`: Retningen, hvor boblen vises. Understøtter `'top'`, `'bottom'`, `'left'` og `'right'`. Standardværdien er `'top'`
- `cls`: Yderligere klassenavn, der føjes til rodnoden
- Returnerer `[setOpen, unmount]`: `setOpen(open, extra_cls)` bruges til styret aktivering/deaktivering og til at føje statusklasser til (f.eks. `'Done'`), mens `unmount()` bruges til afinstallation og oprydning
