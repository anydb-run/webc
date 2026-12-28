# Sistema unificato di pulsanti in vetro liquido

Basandosi sui token di design `Lg`, vengono forniti pulsanti standard, pulsanti di azione principale, pulsanti di avviso, pulsanti strumenti circolari e pulsanti con icone inline conformi a specifiche unificate.

## Punti chiave per l'integrazione

Importare `./ui/Btn/_.js` nel punto di ingresso del componente. Gli eventi del pulsante sono gestiti dal chiamante. Al momento dell'invio della richiesta, impostare `button.disabled = true` e ripristinare lo stato in base alla logica applicativa al termine. Il pulsante deve rimanere disabilitato finché il conto alla rovescia del codice di verifica non è terminato. I pulsanti con icona devono fornire un'etichetta leggibile.

## Esempi di utilizzo

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Descrizione delle classi di stile

- `.Btn`: pulsante standard a capsula in vetro, supporta i modificatori `.Main` (blu principale), `.Err` (rosso di avviso) e `.Pill` (pillola in vetro liquido arrotondata)
- `.Btn.Add` mostra un segno più davanti al testo, il cui colore si adatta a quello del testo; il segno rimane visibile anche in hover e durante la pressione. Può essere combinato con `.Main` e `.LgBtn`.
- `.Btn.Multiline`: il testo lungo va automaticamente a capo e l'altezza del pulsante si adatta al contenuto; ideale per operazioni affiancate su schermi stretti
- `.BtnC`: pulsante strumento flottante circolare da `44x44px`, supporta `.Sm` (pulsante circolare compatto da `28x28px`) e include uno spazio per l'icona `.Ico`
- `.BtnP`: condivide con `.BtnC` lo stesso set di pulsanti a pillola testuali su base a capsula di vetro (`44px` di altezza, larghezza adattiva); `.A` indica l'elemento corrente (ombreggiatura concava)
- `.BtnIco`: pulsante con icona inline da `32x32px` (protezione automatica dalla compressione)
