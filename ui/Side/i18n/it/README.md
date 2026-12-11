# Side Pannello laterale a scorrimento

Componente di cassetta laterale scorrevole in stile glassmorphism, con scrolling virtuale di `ui/Scroll` integrato, chiusura tramite overlay, scorciatoia Esc e gesto di scorrimento per dispositivi mobili.

## Uso

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Contenuto cassetta'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametri

- `dom`: contenitore padre per il montaggio del nodo della cassetta
- `side`: direzione di scorrimento, opzioni: `'left'` (predefinita), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: callback di rendering del contenuto, può restituire una funzione di pulizia
- `onClose`: callback attivato alla chiusura

Restituisce `{ open, close, toggle, isOpen, body, sync, unmount }`.
