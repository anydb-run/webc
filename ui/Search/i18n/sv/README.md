# Global kommandopanel-sökkomponent

Cirkulär frostad söknadsknapp med popup-filterpanel, stöd för `/`- och `Cmd+K`-kortkommandon, automatisk uppdatering av sökdatas källa utan omstart vid språkbyte, piltangentval samt anpassningsbar layout för mjukvarutanangentatur på mobila enheter.

## Användningsexempel

```js
// Metod 1: Ange en listladdare (lang) => lista, data uppdateras automatiskt utan omstart vid språkbyte
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Metod 2: Kombinera med $i18n för att aktivt skicka senaste listan (verkar omedelbart medan panelen är öppen)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Parametrar och export

- Standardexport `Search(dom, source, pop_dom, onPick)`: monterar söknadsknappen och globala kortkommandon, returnerar `[setList, unmount]`
- Namngiven export `searchOpen(pop_dom, source, onPick, onClose)`: öppnar direkt sökpanelen och returnerar en stängningsfunktion
- `source`: stödjer lista som `[name, brief, href?]`-array eller dynamisk laddningsfunktion `(lang) => list | Promise<list>`
