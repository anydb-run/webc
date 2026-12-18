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

// Alternativ 2: Använd $i18n för att aktivt skicka den senaste laddningsfunktionen (gäller omedelbart medan panelen är öppen)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## Parametrar och export

- Standardexporten `Search(dom, source, pop_dom, onPick)` monterar sökknappen och globala genvägar, returnerar `[setList, unmount]`, och `setList(nextSource)` accepterar på samma sätt en laddningsfunktion
- Namngiven export `searchOpen(pop_dom, source, onPick, onClose, onPushSub)` visar sökpanelen direkt och returnerar en stängningsfunktion
- `source(lang)` är en laddningsfunktion som returnerar en lista `[name, brief, href?]` eller ett Promise och anropas automatiskt igen vid språkbyte
