# Pre-caricamento del modulo

`preload(loader)` restituisce `[load, peek]`. Il caricamento inizia solo alla prima chiamata a `load()`; le chiamate concorrenti per lo stesso modulo condividono lo stesso Promise. In caso di fallimento, la chiamata successiva riavvia il caricamento. `peek()` restituisce in modo sincrono il modulo già caricato; se il caricamento non è ancora completato, restituisce `undefined`.

`onIntent(button, load)` esegue il pre-caricamento quando il puntatore entra, viene premuto o si ottiene il focus da tastiera, e restituisce una funzione per rimuovere il listener. Si consiglia di pre-caricare solo il modulo, attendere il clic dell'utente per richiedere i dati applicativi e utilizzare `lazyView` o `lazyDialog` per mostrare lo stato di attesa e il tentativo di nuovo caricamento.

## Parametri ed esportazioni

- `loadCached(loader)` restituisce una funzione di caricamento. La prima chiamata e le chiamate concorrenti condividono lo stesso Promise; in caso di successo, restituisce in modo sincrono il valore in cache, mentre in caso di errore è possibile riprovare. È adatto a scenari in cui è necessario montare in modo sincrono componenti già caricati.
- `loadOnce(loader)` restituisce solo la funzione di caricamento, adatta a pulsanti e finestre pop-up che non richiedono la lettura sincrona del risultato. Le chiamate concorrenti condividono lo stesso Promise; in caso di fallimento, è possibile riprovare.
- `preload(loader)`: `loader()` restituisce un Promise o un risultato di importazione del modulo attendibile. `load()` restituisce il Promise di caricamento condiviso; in caso di fallimento, la cache viene svuotata per consentire un nuovo tentativo. `peek()` restituisce il modulo completato.
- `onIntent(el, load)`: ascolta gli eventi `pointerenter`, `pointerdown` e `focus` di `el` e chiama `load()`, restituendo una funzione per rimuovere il listener. Al verificarsi dell'evento, gli errori di caricamento vengono ignorati; il caricamento effettivo può comunque essere richiamato e gestito nuovamente.
