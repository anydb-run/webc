# Componente di ricerca globale per il pannello comandi

Pulsante di ricerca circolare in vetro smerigliato abbinato a un pannello di filtro a comparsa, con supporto per le scorciatoie `/` e `Cmd+K`, la selezione tramite frecce su/giù e un layout adattivo per la tastiera software su dispositivi mobili.

## Esempio di utilizzo

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Copia componente con un clic', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Parametri ed esportazioni

- Esportazione predefinita `Search(dom, listGet, pop_dom, onPick)`: monta il pulsante di ricerca e le scorciatoie globali, restituendo `unmount()`
- Esportazione nominata `searchOpen(pop_dom, listGet, onPick, onClose)`: apre direttamente il pannello di ricerca e restituisce la funzione di chiusura
- `listGet`: accetta un array o una funzione sincrona/asincrona che restituisce una lista di `[name, brief, href?]`
