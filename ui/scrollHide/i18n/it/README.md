# Nascondi scorrendo verso il basso, mostra scorrendo verso l'alto

Monitora la direzione del contenitore in scorrimento e, tramite una soglia di debounce, attiva lo stato di richiamo o di visualizzazione della barra di navigazione o della barra degli strumenti flottante.

## Punti chiave per l'integrazione

I parametri obbligatori sono il contenitore di scorrimento e `onChange(hidden, floated)`. `offset` determina la posizione in cui inizia il floating, `delta` stabilisce di quanto occorre scorrere prima che lo stato di visibilità cambi. La callback viene attivata solo quando lo stato cambia; all'uscita dalla pagina si richiama la funzione di disassociazione restituita.

## Esempio di utilizzo

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Parametri e valori di ritorno

- `scroll_view`：elemento contenitore da monitorare per lo scorrimento
- `onChange(hide)`：callback di cambio stato; restituisce `true` quando si nasconde scorrendo verso il basso, `false` quando si mostra scorrendo verso l'alto
- `offset = 48`：soglia di sicurezza superiore; se la distanza di scorrimento non supera questo valore, l'elemento rimane sempre visibile
- `delta = 6`：soglia di passo per il debounce; filtra le micro-vibrazioni per evitare lampeggiamenti frequenti
- Restituisce la funzione di pulizia `unmount()`, usata per staccare il listener dello scorrimento
