# Captcha binario di selezione per clic a più round

Componente di verifica tramite selezione basato sul protocollo di codifica binaria `@i18n.site/icode`; include il recupero della sfida tramite `POST /captcha`, il ricaricamento in loco in caso di fallimento, il cambio di lingua in tempo reale e una coda popup seriale FIFO. Compatibile con il middleware di verifica lato server del framework `hix` e con la verifica attiva tramite `reqCap`.

- Montaggio: `Captcha(dom, onSubmit, opt_li?)` restituisce una funzione di dismontaggio. Effettua una richiesta `POST` a `CAP_PATH` (predefinito `/captcha`) per ottenere il frame della `Challenge`; al completamento del clic, codifica `(Seed, Vec<(u16, u16)>)` e chiama `onSubmit(frame, signal)`: se restituisce un `Uint8Array`, ricarica la sfida in loco; se restituisce `false`, recupera nuovamente la sfida; se restituisce `true` o `undefined`, passa allo stato di completamento e attiva `CAP_DONE`
- Popup: `captchaOpen(onSubmit, opt_li?)` esegue la verifica all'interno di un popup a effetto vetro e inoltra `onSubmit`; al completamento restituisce `true`, mentre la chiusura del popup o l'interruzione tramite `CAP_SIGNAL` esterno restituisce `undefined`
- Integrazione: `captchaSolver(opt_li?)` restituisce `[handler, abort]`, un elaboratore popup seriale FIFO; `captchaSolve` è l'istanza predefinita e può essere passata direttamente a `netConf([[NET_ON_CAPTCHA, captchaSolve]])`. In caso di attivazione concorrente di più richieste di verifica, i popup vengono mostrati uno alla volta in ordine di arrivo; se una chiamata in attesa nella coda viene interrotta da un `AbortSignal`, esce immediatamente senza interrompere il popup corrente; interrompere la chiamata attiva o chiudere il popup passa al successivo elemento in attesa
- Codifica/decodifica: `js/codec.js` riutilizza `@i18n.site/icode` ed esporta `challengeDecode` e `clickEncode`; le coordinate vengono passate direttamente come array di numeri

## Costanti delle opzioni (`[[chiave, valore], ...]`)

- `CAP_PATH`: percorso o indirizzo `POST` per ottenere il frame della sfida, predefinito `/captcha`
- `CAP_CHALLENGE`: frame binario della sfida opzionale da pre-caricare come `Uint8Array`; in caso di errore di analisi, si passa automaticamente a `CAP_PATH`
- `CAP_DOM`: nodo contenitore opzionale per il montaggio del popup
- `CAP_SIGNAL`: `AbortSignal` opzionale; in caso di interruzione, chiude il popup e annulla le richieste in corso
- `CAP_DONE`: callback opzionale per il completamento, attivata al termine della visualizzazione dello stato di successo
- `SOLVER_FN` / `SOLVER_ABORT`: costanti per gli indici della tupla restituita da `captchaSolver()`
