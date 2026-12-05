# Finestra modale (supporta overlay, pulsante di chiusura e chiusura con Esc)

Layer modale sfocato per il centramento, con supporto per contenuti personalizzati e callback di chiusura.

## Esempio di utilizzo

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Contenuto del messaggio')
  $add(card, title)
  return () => {}
})
```

## Descrizione dei parametri

- `render(card, boxClose)`：monta il contenuto della finestra e restituisce una closure per la pulizia
- `dom`：contenitore di destinazione per il montaggio, di default utilizza `$root()`
- `cls`：classe aggiuntiva da applicare al nodo radice `.Box` (ad esempio `Wide` per una finestra più ampia)
- `onClose`：callback di notifica dopo la chiusura della finestra
- `closable`：indica se consentire la chiusura tramite overlay, pulsante in alto a destra e tasto `Esc`; di default `true`
