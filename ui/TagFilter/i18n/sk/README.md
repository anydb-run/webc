# Rozbaľovací výber na filtrovanie kariet podľa štítkov

Hydratujte rozbaľovací zoznam `.TagFilter` priamo generovaný serverom (DOM štruktúra `ui/Select`) na interaktívny `Select`. Po výbere štítku skryte v rámci scope nepasujúce `.TlCard` aj `.TlYear` bez viditeľných kariet.

## Príklad použitia

```js
// Scope priamo generovaný na stránke alebo klonovaný obsahuje .TagFilter a .TlCard[data-tag]
const un = tagFilter(scope)
```

## Dohoda

- Uzly možností `.Opt[data-val]`; prázdny `data-val` znamená všetky; `.OptTxt` je názov štítku, voliteľné `.OptMeta` je počet príspevkov
- Karty `.TlCard[data-tag]` obsahujú slugy štítkov oddelené medzerou
- Vracia funkciu na odinštalovanie; na obsah klonovanej zásuvky ju možno zavolať opakovane, každá s nezávislým filtrovaním
