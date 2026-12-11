# Finestra modale (supporta overlay, pulsante di chiusura e chiusura con Esc)

Overlay modale in vetro smerigliato centrato, con supporto per contenuti di card personalizzati, chiusura al clic della maschera e tramite la scorciatoia `Esc`.

## Esempio di utilizzo

```js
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
- `closable`: se consentire la chiusura tramite maschera, pulsante di chiusura e tasto `Esc`; il valore predefinito è `true`
