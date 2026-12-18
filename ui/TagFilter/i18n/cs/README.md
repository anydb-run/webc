# Rozbalovací výběr pro filtrování karet podle štítků

Hydratujte rozevírací nabídku `.TagFilter` přímo vygenerovanou serverem (struktura DOM komponenty `ui/Select`) na interaktivní `Select`. Po výběru štítku skryjte v rámci scope karty `.TlCard`, které mu neodpovídají, i `.TlYear` bez viditelných karet.

## Příklad použití

```js
// Scope přímo vygenerovaný na stránce nebo vytvořený klonováním obsahuje .TagFilter a .TlCard[data-tag]
const un = tagFilter(scope)
```

## Konvence

- Uzly možností `.Opt[data-val]` – prázdné `data-val` znamená všechny; `.OptTxt` je název štítku, volitelné `.OptMeta` je počet článků
- Karta `.TlCard[data-tag]` obsahuje sluggy štítků oddělené mezerou
- Funkce vrací funkci pro odinstalování; na klonovaný obsah zásuvky lze volat znovu, každá instance filtruje nezávisle
