# Lättviktskomponent för flytande bubbeltips i glasstil

Tipsbubblan kan placeras ovanför, under, till vänster eller till höger om utlösarelementet. Den visas vid svävning med muspekaren eller tangentbordsfokus och döljs när muspekaren klickas och sedan flyttas bort. Använd `setOpen(true)` för att hålla bubblen synlig eller interagera med innehållet, och `setOpen(false)` efter användning för att frigöra fastläget.

## Integrationspunkter

Två renderingsfunktioner krävs för att skapa respektive utlösarområde och bubbelinnehåll. Båda kan returnera en städningsfunktion. Vid manuell styrning används `setOpen(true, cls)` för att öppna och bifoga statusstilar, `setOpen(false)` för att stänga och `unmount()` för att frigöra båda områdena.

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
- `pos`: Poppriktning. Stödjer `'top'`, `'bottom'`, `'left'` och `'right'`, med `'top'` som standard. När `'start'` eller `'end'` används byter bubblen automatiskt sida baserat på sidans skrivriktning.
- `cls`: extra klassnamn som läggs till rotnoden
- Returnerar `[setOpen, unmount]`: `setOpen(open, extra_cls)` används för styrd växling och tillägg av statusklasser (t.ex. `'Done'`), `unmount()` används för avmontering och städning
