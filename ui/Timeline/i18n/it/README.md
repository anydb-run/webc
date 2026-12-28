# Navigazione timeline con schede data raggruppate per anno

Elenco di schede di data raggruppate per anno, destinato all'elenco degli articoli del blog e al registro delle versioni. Su desktop appare come una barra laterale fissata in alto; su schermi stretti (`<= 860px`) si riduce a un elenco normale della larghezza della pagina. Supporta il rendering CSR e l'idratazione statica SSG.

## Punti chiave per l'integrazione

La timeline utilizza un elenco di gruppi come sorgente dati. Dopo aver passato `onPick(href, name)`, l'applicazione gestisce il reindirizzamento. `init(title, group_li)` aggiorna in modo sincrono il titolo, i gruppi per anno e il conteggio totale. `setActive(indexOrHref)` aggiorna separatamente l'elemento corrente. Per le pagine statiche, è sufficiente chiamare `timelineHydrate(root)` per gestire il filtraggio tramite tag.

## Esempio di utilizzo

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blog', [
  ['2026', [['Rilascio del motore', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Idratazione progressiva del DOM statico (montaggio del filtro a discesa per tag)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametri ed esportazioni

- `Timeline(dom, onPick = null, extraRender = null)` restituisce `[init, setActive, unmount]`.
- `init(title, group_li)` aggiorna il titolo, i gruppi e il conteggio. Ogni gruppo è strutturato come `[Anno, Elenco articoli]`, e ogni articolo come `[Titolo, Data, Link, Stato di selezione, Data ISO]`. Per impostazione predefinita, il link è una stringa vuota, lo stato di selezione è false e, se la data ISO viene omessa, si utilizza il testo della data visualizzato.
- `setActive(indexOrHref)` aggiorna l'elemento corrente in base a un indice (partendo da zero) o all'indirizzo del link. Se viene passato `onPick(href, name)`, il clic sulla scheda impedisce il reindirizzamento nativo e richiama la funzione di callback; al termine di questa, l'applicazione decide se effettuare la navigazione.
- `extraRender(act)` riceve il nodo dell'area operativa al primo montaggio, consentendo di aggiungere pulsanti o componenti e restituendo una funzione di pulizia.
- Esportazione nominata `timelineHydrate(root)`: idrata il menu a discesa `.TagFilter` renderizzato direttamente tramite SSR in `ui/TagFilter`, nasconde le schede non corrispondenti e gli anni vuoti in base al `data-tag` della scheda, e restituisce una funzione di dismontaggio.
