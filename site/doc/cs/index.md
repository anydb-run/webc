# WebC

Minimalistické funkcionální webové komponenty, vícejazyčnost na úrovni kompilace s nulovou provozní zátěží a engine pro statické HTML + dynamické ostrovní weby.

## Klíčový návrh

- Žádné vázání na runtime framework: komponenty exportují pouze čisté funkce `(dom, ...args) => unmount`, které prostřednictvím jemně granularních primitiv `$` přímo ovládají nativní DOM.
- Kompilační makro `$i18n`: v fázi sestavení se vícejazyčný text přímo kompiluje do numerických slotů a jazykových balíčků rozdělených na vyžádání s minimální zátěží uzavírek.
- Distribuční řetězec bez závislostí: `webc dl` a `webc pub` generují zdrojový kód komponent, který nevyžaduje instalaci přes npm a lze jej přímo importovat pomocí ESM URL v prohlížeči nebo použít po lokálním zkopírování.
- Přednost statickému obsahu, dynamické ostrovy (SSG + Islands): základní dokumentace, navigace, katalog komponent a vzorce v MathML se během sestavení přímo generují jako kompletní sémantické HTML; vyhledávání, přepínání jazyka, kopírování kódu a sandbox komponent postupně rozšiřuje lehký ostrovní režim.

> [!TIP]
> V terminálu spusťte `bun dev` a stránku si můžete v reálném čase prohlížet na adrese `http://127.0.0.1:3000`. Podporuje se horké aktualizování souborů ve formátech `.md`, `.pug` a `.nt`.

## Rychlý start

```sh
bun dev
bun site --ext .html --preview
```
