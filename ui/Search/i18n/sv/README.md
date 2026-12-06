# Global kommandopanel-sökkomponent

Rund sökknapp med frostat glas-efekt tillsammans med en popup-filterpanel, med stöd för kortkommandona `/` och `Cmd+K`, navigering med piltangenter samt anpassad layout för mobilt mjukvarutangentbord.

## Användningsexempel

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Kopiera komponenten med ett klick', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Parametrar och export

- Standardexporten `Search(dom, listGet, pop_dom, onPick)`: monterar sökknappen samt globala kortkommandon och returnerar `unmount()`
- Namngiven export `searchOpen(pop_dom, listGet, onPick, onClose)`: visar sökpanelen direkt och returnerar en stäng-funktion
- `listGet`: stödjer en array eller en synkron/asynkron funktion som returnerar en lista av `[name, brief, href?]`
