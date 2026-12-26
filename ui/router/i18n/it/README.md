# Routing del client e cambio di pagina

Inizializzare il routing con quattro funzioni obbligatorie. Dopo aver configurato i comportamenti opzionali, chiamare `mount(main)` per collegare il contenitore principale e iniziare a intercettare i link interni al sito.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Le quattro funzioni obbligatorie

- `routeParse(pathname, hash)` restituisce `[lang, out, hash, canonicalPath?]`, ovvero rispettivamente la lingua, l'identificatore della pagina, l'ancora e il percorso canonico.
- `pageLoad(lang, out, signal)` recupera i dati della pagina e restituisce `[RT_OK, page_li, side_li?]`. Se la pagina non viene trovata, restituisce `[RT_NOT_FOUND, page_li]`; in caso di errore di rete, restituisce `[RT_NET_ERR, err]`.
- `viewLoad(page_li, is_nf, signal)` carica il modulo della vista, dove `is_nf` indica se si tratta di una pagina 404.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` monta la vista e può restituire la funzione di disinstallazione per la pagina corrente.

## Comportamenti opzionali

- `setKeepScroll(['ui/index'])` specifica, tramite l'identificatore della pagina, l'elenco delle pagine di cui memorizzare la posizione di scorrimento. All'uscita, la posizione viene salvata in base al percorso e ai parametri di query; al ritorno tramite un link normale, viene ripristinata subito dopo il montaggio della vista. Per i link con un'ancora, si dà priorità al posizionamento sul target; con i comandi Avanti e Indietro del browser, viene comunque ripristinata la posizione al momento dell'uscita.
- `setSkip(prefix_li)` imposta i prefissi di percorso da saltare. `setHashRoute(true)` è utile per il routing delle ancore offline. `setCache(false)` e `setPrefetch(false)` disattivano rispettivamente la cache delle pagine e il prefetch al passaggio del mouse.
- `setOnStart(fn)` esegue `fn(url)` prima della richiesta e può restituire una funzione che indica di interrompere il caricamento. `setInitialCleanup(fn)` fornisce la logica di disinstallazione per la pagina iniziale.
- `setOnSwap(fn)` esegue `fn(page_li, side_li, route_li, is_nf, signal)` prima della sostituzione della vista. `setOnDone(fn)` esegue `fn(url, canonicalPath, hash, is_nf)` al completamento. `setOnError(fn)` riceve `fn(url, err)`.

## Operazioni sulla pagina

`go(url, force?)` avvia la navigazione; `curState()` legge la posizione corrente e `cacheClear()` svuota la cache. Al momento dell'uscita dall'applicazione, chiamare `unmount()` per interrompere le richieste in corso, rimuovere i listener e disinstallare la pagina corrente.
