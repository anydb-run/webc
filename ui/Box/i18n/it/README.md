# Finestra modale (supporta overlay, pulsante di chiusura e chiusura con Esc)

I dialoghi a comparsa sono centrati; il contenuto della card è personalizzabile. Per chiudere, fare clic sul pulsante di chiusura circolare sotto la card oppure sull'oscuramento. Se più dialoghi si sovrappongono, premere `Esc` chiude solo quello in cima.

## Card inline

Chiamare `boxCard(cls?)` crea una card che condivide lo stile del dialogo. Utilizzare `$add(dom, card)` per inserirla nella pagina; il contenuto viene montato dal chiamante. Le card inline non hanno oscuramento, pulsante di chiusura né ascoltatore della tastiera: sono adatte alla anteprima di moduli.

## Dialoghi già collegati

- [Confirm](https://webc.site/zh/ui/Confirm) attende la conferma dell'utente tramite `await Confirm(titolo, descrizione)`.
- [BoxMd](https://webc.site/zh/ui/BoxMd) mostra un documento Markdown tramite `await BoxMd(url)`.
- [Auth](https://webc.site/zh/ui/Auth) inizializza la gestione degli account e, dopo aver registrato i metodi di accesso necessari, consente di chiamare direttamente `await authOpen()`.
- [Captcha](https://webc.site/zh/ui/Captcha) utilizza `const [, open] = init(load, submit)` e poi chiama `await open()`.
- [I18n](https://webc.site/zh/ui/I18n) e [Search](https://webc.site/zh/ui/Search) forniscono rispettivamente `i18nOpen` e `searchOpen`; dopo la chiamata restituiscono una funzione di chiusura manuale.

## In attesa di un'azione dell'utente

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Conferma'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)`: chiamare `done()` indica esito positivo e restituisce `true`. Oscuramento, pulsante di chiusura, Esc o segnale di interruzione restituiscono `false`. All'chiusura si smonta prima il contenuto, si ripristina il focus originale, poi termina l'attesa.

## Gestione dei dialoghi e dei risultati

- `boxDialog(render, cls, dom?)` restituisce `[result, close]`. Chiamare `done(value)` completa l'operazione e restituisce il risultato di business; al momento della chiusura tramite `close()`, `await result` restituisce `false`.
- `boxScope(dialog)` restituisce `[open, dismiss]`. `await open(...args)` attende il risultato. Chiamare `dismiss()` al momento dello smontaggio della pagina di appartenenza chiude solo i dialoghi aperti da quella pagina; le operazioni di business già inviate continuano a essere eseguite.

## Controllo manuale della chiusura

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Contenuto del messaggio')
  $add(card, title)
  return () => {}
})
```

## Descrizione dei parametri

- L'export di default `Box(render, dom?, cls?, onClose?, closable?)` restituisce la funzione di chiusura manuale `close()`.
- `render(card, boxClose)`：monta il contenuto della finestra e restituisce una closure per la pulizia
- `dom`：contenitore di destinazione per il montaggio, di default utilizza `$root()`
- `cls`：classe aggiuntiva da applicare al nodo radice `.Box` (ad esempio `Wide` per una finestra più ampia)
- `onClose`：callback di notifica dopo la chiusura della finestra
- `closable`: se consentire la chiusura tramite maschera, pulsante di chiusura e tasto `Esc`; il valore predefinito è `true`
