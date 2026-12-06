# Globālā komandu paneļa meklēšanas komponents

Apaļš matēta stikla meklēšanas poga ar uznirstošo filtrēšanas paneli; atbalsta īsinājumtaustiņus `/` un `Cmd+K`, izvēli ar bultiņām augšup un lejup, kā arī adaptīvu izkārtojumu mobilajām ierīcēm ar virtuālo tastatūru.

## Lietošanas piemērs

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Viena klikšķa kopēšanas komponents', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Parametri un eksportēšana

- Noklusējuma eksports `Search(dom, listGet, pop_dom, onPick)`: piesaista meklēšanas pogu un globālos īsinājumtaustiņus, atgriežot `unmount()`
- Nosauktais eksports `searchOpen(pop_dom, listGet, onPick, onClose)`: tieši atver meklēšanas paneli un atgriež aizvēršanas funkciju
- `listGet`: atbalsta masīvu vai sinhronu/asinhronu funkciju, kas atgriež sarakstu `[name, brief, href?]`
