# Lättviktskomponent för flytande bubbeltips i glasstil

Monterar flytande tipsbubblor i fyra riktningar – uppåt, nedåt, vänster och höger – kring utlösningselementet, med mjuk visning vid hovring, fokus eller styrd aktivering.

## Användningsexempel

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parametrar och returvärden

- `dom`: värdnod för montering
- `triggerRender(trig)`: monterar innehåll i utlösarområdet och kan returnera en städfunktion
- `popRender(tip)`: monterar bubblans innehåll och kan returnera en städfunktion
- `pos`: visningsriktning, stöder `'top'`, `'bottom'`, `'left'`, `'right'`, standard `'top'`
- `cls`: extra klassnamn som läggs till rotnoden
- Returnerar `[setOpen, unmount]`: `setOpen(open, extra_cls)` används för styrd växling och tillägg av statusklasser (t.ex. `'Done'`), `unmount()` används för avmontering och städning
