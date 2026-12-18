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

// Metodo 2: in abbinamento a $i18n, invia attivamente l'ultima funzione di caricamento (efficace in tempo reale durante l'apertura del pannello)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## Parametri ed esportazioni

- Esportazione predefinita `Search(dom, source, pop_dom, onPick)`: monta il pulsante di ricerca e le scorciatoie globali, restituisce `[setList, unmount]`; `setList(nextSource)` accetta anch'essa una funzione di caricamento
- Esportazione nominata `searchOpen(pop_dom, source, onPick, onClose, onPushSub)`: apre direttamente il pannello di ricerca e restituisce la funzione di chiusura
- `source(lang)`: funzione di caricamento che restituisce una lista `[name, brief, href?]` o una Promise; viene richiamata automaticamente al cambio di lingua
