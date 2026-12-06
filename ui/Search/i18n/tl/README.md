# Global na search component para sa command panel

Isang bilog na frosted glass search button na may kasamang pop-up filter panel, sumusuporta sa `/` at `Cmd+K` shortcuts, pagpili gamit ang arrow keys, at adaptive layout para sa soft keyboard sa mobile.

## Halimbawa ng paggamit

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'I-copy ang component sa isang click', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Mga parameter at export

- Default na inilalabas ang `Search(dom, listGet, pop_dom, onPick)`: i-mount ang search button at ang global shortcut, at magbabalik ng `unmount()`
- Named export na `searchOpen(pop_dom, listGet, onPick, onClose)`: direktang i-pop up ang search panel at magbabalik ng function para isara ito
- `listGet`: sumusuporta sa array o sa isang synchronous/asynchronous na function na nagbabalik ng listahan ng `[name, brief, href?]`
