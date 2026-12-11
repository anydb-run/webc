# Componente di ricerca globale per il pannello comandi

Un pulsante di ricerca circolare in vetro smerigliato affiancato da un pannello di filtro a comparsa, con supporto per le scorciatoie `/` e `Cmd+K`, aggiornamento automatico e senza ricaricamento della sorgente dati di ricerca al cambio di lingua, selezione tramite frecce su/giù da tastiera e layout adattivo per la tastiera soft su dispositivi mobili.

## Esempio di utilizzo

```js
// Metodo 1: passare un caricatore di liste (lang) => che aggiorna i dati automaticamente senza ricaricamento al cambio di lingua
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Metodo 2: integrare con $i18n per inviare attivamente le liste aggiornate (effetti immediati durante l'apertura del pannello)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Parametri ed esportazioni

- Esporta di default `Search(dom, source, pop_dom, onPick)`: monta il pulsante di ricerca e le scorciatoie globali, restituendo `[setList, unmount]`
- Esporta con nome `searchOpen(pop_dom, source, onPick, onClose)`: apre direttamente il pannello di ricerca e restituisce la funzione di chiusura
- `source`: accetta un array di liste `[name, brief, href?]` oppure una funzione di caricamento dinamico `(lang) => list | Promise<list>`
