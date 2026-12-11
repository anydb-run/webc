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

// Způsob 2: ve spolupráci s $i18n aktivně odesílat nejnovější seznam (okamžitě se projeví, dokud je panel otevřený)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Parametry a exporty

- Výchozí export `Search(dom, source, pop_dom, onPick)`: připojí tlačítko vyhledávání a globální klávesové zkratky, vrací `[setList, unmount]`
- Pojmenovaný export `searchOpen(pop_dom, source, onPick, onClose)`: přímo otevře panel vyhledávání a vrátí funkci zavření
- `source`: podporuje pole seznamu `[name, brief, href?]` nebo dynamickou načítací funkci `(lang) => list | Promise<list>`
