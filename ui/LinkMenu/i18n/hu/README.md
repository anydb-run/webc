# Felső sáv külső hivatkozás menü

A kódmegosztó platformokat, közösségi fiókokat vagy más külső hivatkozásokat egy gombba helyezheti. Minden hivatkozás új fület nyit, és a böngésző jobb klikkes menüjével a cím másolható.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` a megadott sorrendben jeleníti meg a hivatkozásokat. Minden elem `[kulcsnév, cím]` formátumú, kérjük, megbízható HTTP vagy HTTPS címet adjon meg.
- Üres lista esetén nem jelenik meg a gomb. Ha csak egy elem van, az ikonra kattintva közvetlenül megnyílik a hivatkozás. Több elem esetén a gombra kattintva vagy a fel/le nyilakkal bonthatja ki a menüt, a nyilakkal választhat, és az Enterrel nyithatja meg. Az Esc billentyűvel behúzható a menü, és a fókusz visszakerül a gombra.
- A `github` és `atomgit` kulcsok beépített ikonnal és platformnévvel rendelkeznek. A többi kulcs alapértelmezetten láncszem-ikont és a kulcsnévet jeleníti meg. A kulcsnév egyben a hivatkozás CSS-osztálynéve is; a `:is(.LinkMenu.bsky, .LinkMenu .bsky)` szelerekkel beállítható a `--link-icon: url('./svg/bsky.svg')`.
- A `$i18n` visszahívásban meghívható a `init(menü név, hivatkozás névlista)`, amely az eredeti sorrendben frissíti a neveket, és megőrzi a fókuszt. Ha a névlista el van hagyva, az alapértelmezett nevek használatba lépnek. Egyetlen hivatkozás esetén a lista első elemét használja a gomb névként.
- Az `unmount()` behúzza a menüt, eltávolítja a csomópontokat és az eseményfigyelőket, ismételten hívható.
