# Komponenta globálního vyhledávání v příkazovém panelu

Kruhové vyhledávací tlačítko s efektem matného skla v kombinaci s vyskakovacím filtračním panelem, podporuje klávesové zkratky `/` a `Cmd+K`, automatickou aktualizaci zdroje dat vyhledávání bez obnovení stránky při přepnutí jazyka, výběr pomocí kláves se šipkami nahoru a dolů a adaptivní rozvržení pro softwarovou klávesnici na mobilních zařízeních.

## Klíčové body integrace

Stačí otevřít panel a můžete začít zadávat. Komponenta současně načte modul seznamu vyhledávání i data. Během čekání se zobrazí `Load`, v případě selhání lze pokus zopakovat. Při výběru výsledku obdrží `onPick(item)` kompletní položku a aplikace rozhodne, jak navigovat. Chcete-li panel otevřít pouze jednou, zavolejte `searchOpen` a uložte funkci pro jeho zavření, kterou vrátí.

## Příklad použití

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Pokud data pocházejí ze slovníku komponenty, můžete je inicializovat přímo v jeho zpětném volání. Při změně jazyka znovu zavolejte `init`; již otevřený panel aktualizuje výsledky novým seznamem a zachová zadaný text pro vyhledávání.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Před zavřením stránky nejprve zavolejte `un_i18n()`, abyste odhlásili externí odběry, a poté `unmount()`, abyste panel zavřeli a uvolnili klávesové zkratky.

## Parametry a exporty

- Zavoláním `Search(dom, pop_dom, onPick?)` namontujete tlačítko vyhledávání a klávesové zkratky; vrátí se `[init, unmount]`. Pomocí `init(sourceGet)` nastavte nebo nahraďte funkci pro načítání.
- Název exportu `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: přímo zobrazí panel vyhledávání a vrátí funkci pro jeho zavření
- `sourceGet(lang, signal)` přijímá kód jazyka a volitelný signál pro zrušení a vrací pole položek nebo Promise, které se na toto pole vyřeší. Každá položka má tvar `[name, brief, href?]`, tedy název, stručný popis a volitelný odkaz. Při absenci výsledků se vrátí `[]`. Při změně jazyka, výměně zdroje dat nebo zavření panelu se starý signál zruší a opožděné výsledky nový seznam nepřepíší.
- `onPick(item)` přijímá vybranou kompletní položku a nemusí nic vracet. Komponenta panel po svém volání okamžitě zavře.
