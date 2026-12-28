# Side sideudtrækspanel

Glasmorfisk glide-ud sideudtrækskomponent med indbygget virtuel scrolling via `ui/Scroll`, maske-lukning, Esc-genvejstast og glidegestus-lukning på mobil.

## Nøglepunkter for integration

Overdræt vært og `render(body, close)` for at oprette en skuffe, og kald `open()` for at vise den. `close()` skjuler skuffen, mens indholdet bevares, hvorefter den valgfrie `onClose()` udføres. Ved permanent fjernelse kaldes `unmount()`, som desuden udfører oprydningen returneret af gengivelsesfunktionen for indholdet.

## Brug

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Indhold i sidepanelet'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametre

- `dom`: Forældrekontaineren, som udtrækspanelets node monteres på
- `render(body, close)`: Gengivelses-tilbagekaldsfunktion for indhold; kan returnere en oprydning-funktion
- `side`: Glide-ud-retning; mulige værdier: `'left'` (standard), `'right'`, `'top'`, `'bottom'`
- `onClose`: Tilbagekaldsfunktion, der udløses ved lukning

Returnerer `{ open, close, toggle, isOpen, body, sync, unmount }`.
