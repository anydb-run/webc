# Stili per badge numerici e capsule di stato

Micro-badge a forma di pillola in vetro con stile puro (`.Badge`), che condivide la superficie vetrata (`--bg-ctl`), il bordo sottile e l'ombra morbida con `.BtnC`/`.BtnP`; di default utilizza la numerazione a larghezza fissa e include le varianti semantiche standard, principale, successo e avviso.

## Punti chiave per l'integrazione

Dopo l'import degli stili, è sufficiente inserire `Badge` nel nodo del contatore. Per aggiornare la quantità, modificare direttamente il testo; per cambiare stato, sostituire classi come `Ok`, `Err` ecc., senza alcuna inizializzazione né abbonamento. Quando si usa il colore per indicare lo stato, affiancare sempre una descrizione testuale.

## Esempio di utilizzo

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Descrizione delle classi di stile

- `.Badge`: pillola di base in vetro per il conteggio (altezza `20px`), con `tabular-nums` per la numerazione a larghezza fissa
- `.Badge.Main`: etichetta testuale con contorno del colore principale
- `.Badge.Ok`: etichetta testuale con contorno verde
- `.Badge.Err`: etichetta testuale con contorno rosso
