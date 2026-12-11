# Stili per badge numerici e capsule di stato

Badge a capsula minimalista e puramente stilizzato (`.Badge`), con impaginazione numerica a larghezza fissa di default; include varianti semantiche standard, principale, di successo e di avviso.

## Esempio di utilizzo

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Descrizione delle classi di stile

- `.Badge`: capsula numerica di base, grigia e con angoli arrotondati; attiva i numeri a larghezza fissa tramite `tabular-nums`
- `.Badge.Main`: etichetta di stato semitrasparente in blu principale
- `.Badge.Ok`: etichetta positiva semitrasparente in verde
- `.Badge.Err`: etichetta di avviso semitrasparente in rosso
