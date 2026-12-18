# Komponenta globálního vyhledávání v příkazovém panelu

Kruhové vyhledávací tlačítko s efektem matného skla v kombinaci s vyskakovacím filtračním panelem, podporuje klávesové zkratky `/` a `Cmd+K`, automatickou aktualizaci zdroje dat vyhledávání bez obnovení stránky při přepnutí jazyka, výběr pomocí kláves se šipkami nahoru a dolů a adaptivní rozvržení pro softwarovou klávesnici na mobilních zařízeních.

## Příklad použití

```js
// Způsob 1: předat (lang) => zavaděč seznamu, při přepnutí jazyka automaticky aktualizovat data bez obnovení stránky
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Druhý způsob: pomocí $i18n aktivně odesílat nejnovější funkci načítání (platí okamžitě, dokud je panel otevřený)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## Parametry a exporty

- Výchozí export `Search(dom, source, pop_dom, onPick)`: namontuje tlačítko vyhledávání a globální klávesové zkratky, vrátí `[setList, unmount]`; `setList(nextSource)` rovněž přijímá funkci načítání
- Názvaný export `searchOpen(pop_dom, source, onPick, onClose, onPushSub)`: přímo zobrazí panel vyhledávání a vrátí funkci pro zavření
- `source(lang)`: funkce načítání, která vrací seznam `[name, brief, href?]` nebo Promise; při změně jazyka se automaticky znovu zavolá
