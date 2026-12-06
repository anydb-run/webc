# Komponenta globálního vyhledávání v příkazovém panelu

Kulaté vyhledávací tlačítko s efektem matného skla doplněné vyskakovacím panelem filtrů podporuje klávesové zkratky `/` a `Cmd+K`, výběr šipkami nahoru a dolů a adaptivní rozložení pro softwarovou klávesnici na mobilních zařízeních.

## Příklad použití

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Zkopírování komponenty jedním kliknutím', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Parametry a exporty

- Výchozí export `Search(dom, listGet, pop_dom, onPick)`: připojí vyhledávací tlačítko a globální klávesové zkratky a vrátí `unmount()`
- Pojmenovaný export `searchOpen(pop_dom, listGet, onPick, onClose)`: přímo otevře vyhledávací panel a vrátí funkci pro jeho zavření
- `listGet`: podporuje pole nebo synchronní/asynchronní funkci, která vrací seznam `[name, brief, href?]`
