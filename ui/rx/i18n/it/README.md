# Contenitore di valori reattivi minimalista e sottoscrizioni derivate

Contenitore di segnali reattivi in funzioni pure senza dipendenze, che offre contenitori di stato, calcoli derivati e gestione degli effetti collaterali.

## Esempio di utilizzo

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Interfacce esportate

- `hook(replay = false)` restituisce `[on, emit]`. Se lo stesso callback viene sottoscritto più volte, viene registrato una sola volta. Se `replay` è abilitato, i nuovi sottoscrittori ricevono immediatamente i parametri dell'ultima attivazione
- `val(init)`: crea un valore reattivo e restituisce `[get, set, sub]`; se il valore non cambia, le notifiche vengono automaticamente saltate tramite `Object.is`
- `calc(dep_li, fn)`: deriva un valore calcolato in base a una lista di segnali di dipendenza e restituisce `[get, unmount, sub]`
- `bind(src, fn)`: esegue immediatamente una volta il callback e si iscrive alle modifiche, restituendo la funzione per annullare la sottoscrizione

## Registrazione e rimozione di callback opzionali

`setter(apply)` crea una funzione di registrazione per un'opzione o per un gruppo di callback da sostituire insieme, ad esempio `let onError` e `const setOnError = setter((fn) => (onError = fn))`. La chiamata a `setOnError(fn)` restituisce la funzione di rimozione per la registrazione corrente. Se la stessa funzione viene impostata più volte, la vecchia funzione di rimozione non annulla la nuova registrazione. `setOnError(null)` azzera il callback. Nella registrazione con più parametri, `apply` riceve tutti i parametri nell'ordine originale; alla rimozione l'intero gruppo viene cancellato.

## Opzioni per la singola chiamata

`optionsNew(define, defaults)` crea opzioni indipendenti per ciascuna chiamata. `define(update)` restituisce un insieme di metodi di configurazione nominati; `update` aggiorna l'istanza corrente e la restituisce. Per l'utilizzo, vedi [Rendering di Markdown](https://webc.site/zh/ui/markdown).

## Broadcast tra schede

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` utilizza il `BroadcastChannel` nativo del browser. `post(data)` invia un messaggio alle altre istanze dello stesso canale e della stessa origine. L'istanza corrente non riceve i messaggi da essa stessa inviati. `on(fn)` restituisce la funzione per annullare l'iscrizione; `close()` chiude il canale.
