# Componente di ricerca globale per il pannello comandi

Un pulsante di ricerca circolare in vetro smerigliato affiancato da un pannello di filtro a comparsa, con supporto per le scorciatoie `/` e `Cmd+K`, aggiornamento automatico e senza ricaricamento della sorgente dati di ricerca al cambio di lingua, selezione tramite frecce su/giù da tastiera e layout adattivo per la tastiera soft su dispositivi mobili.

## Punti chiave dell'integrazione

Basta aprire il pannello per iniziare a digitare. Il componente carica simultaneamente il modulo dell'elenco di ricerca e i dati; durante l'attesa viene mostrato `Load` e, in caso di errore, è possibile ritentare. Alla selezione di un risultato, `onPick(item)` riceve la voce completa: è l'applicazione a decidere come navigare. Se si intende aprire il pannello una sola volta, chiamare `searchOpen` e conservare la funzione di chiusura restituita.

## Esempio di utilizzo

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Se i dati provengono dal dizionario del componente, è possibile inizializzare direttamente nella callback del dizionario. Al cambio di lingua, richiamare `init`; il pannello già aperto aggiornerà i risultati con il nuovo elenco, mantenendo il termine di ricerca.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Al momento di chiudere la pagina, chiamare prima `un_i18n()` per annullare le sottoscrizioni esterne, poi `unmount()` per chiudere il pannello e rilasciare le scorciatoie da tastiera.

## Parametri ed esportazioni

- Chiamare `Search(dom, pop_dom, onPick?)` per montare il pulsante di ricerca e la scorciatoia da tastiera; restituisce `[init, unmount]`. Usare `init(sourceGet)` per impostare o sostituire la funzione di caricamento.
- Esportazione con nome `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: apre direttamente il pannello di ricerca e restituisce la funzione di chiusura
- `sourceGet(lang, signal)` riceve il codice lingua e un segnale di annullamento facoltativo; restituisce un array di voci o una Promise che si risolve in un tale array. Ogni voce è `[name, brief, href?]`: nome, descrizione e link facoltativo. In assenza di risultati restituisce `[]`. Il cambio di lingua, la sostituzione della fonte dati o la chiusura del pannello annullano il segnale precedente; i risultati in ritardo non sovrascriveranno la nuova lista.
- `onPick(item)` riceve l'intera voce selezionata; non richiede un valore di restituzione. Il componente chiude immediatamente il pannello dopo la chiamata.
