# Side Pannello laterale a scorrimento

Componente di cassetta laterale scorrevole in stile glassmorphism, con scrolling virtuale di `ui/Scroll` integrato, chiusura tramite overlay, scorciatoia Esc e gesto di scorrimento per dispositivi mobili.

## Punti chiave dell'integrazione

Fornire host e `render(body, close)` per creare il drawer e chiamare `open()` per visualizzarlo. `close()` nasconde il drawer mantenendone il contenuto; la funzione opzionale `onClose()` viene eseguita di conseguenza. Per una rimozione permanente, chiamare `unmount()`, che esegue anche la logica di pulizia restituita dalla funzione di rendering del contenuto.

## Uso

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Contenuto cassetta'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametri

- `dom`: contenitore padre per il montaggio del nodo della cassetta
- `render(body, close)`: callback di rendering del contenuto, può restituire una funzione di pulizia
- `side`: direzione di scorrimento, opzioni: `'left'` (predefinita), `'right'`, `'top'`, `'bottom'`
- `onClose`: callback attivato alla chiusura

Restituisce `{ open, close, toggle, isOpen, body, sync, unmount }`.
