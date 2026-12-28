# Stili per badge numerici e capsule di stato

Badge a pillola in vetro semitrasparente, puramente stilistico (`.Badge`), che unisce sfondo pastello, bordo sottile e leggero riflesso in alto; di default adotta la tipografia numerica tabulare a `11px` e include cinque varianti semantiche integrate: predefinita, colore principale, successo, avviso ed errore.

## Punti chiave per l'integrazione

Dopo l'import degli stili, è sufficiente inserire `Badge` nel nodo del contatore. Per aggiornare la quantità, modificare direttamente il testo; per cambiare stato, sostituire classi come `Ok`, `Err` ecc., senza alcuna inizializzazione né abbonamento. Quando si usa il colore per indicare lo stato, affiancare sempre una descrizione testuale.

## Esempio di utilizzo

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Descrizione delle classi di stile

- `.Badge`: pillola di conteggio base in vetro (altezza `20px`, dimensione del testo `11px`), con `tabular-nums` per cifre a larghezza tabulare
- `.Badge.Main`: etichetta con sfondo e bordo in tonalità pastello del colore principale
- `.Badge.Ok`: etichetta con sfondo e bordo in tonalità pastello di verde
- `.Badge.Warn`: etichetta con sfondo e bordo in tonalità pastello di ambra
- `.Badge.Err`: etichetta con sfondo e bordo in tonalità pastello di rosso
