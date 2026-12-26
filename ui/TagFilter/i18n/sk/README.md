# Rozbaľovací výber na filtrovanie kariet podľa štítkov

Hydratujte rozbaľovací zoznam `.TagFilter` priamo generovaný serverom (DOM štruktúra `ui/Select`) na interaktívny `Select`. Po výbere štítku skryte v rámci scope nepasujúce `.TlCard` aj `.TlYear` bez viditeľných kariet.

## Kľúčové body integrácie

Do `tagFilter(scope)` odovzdajte koreňový uzol, ktorý obsahuje zároveň panel na filtrovanie aj karty časovej osi. Filtrovanie ovplyvňuje iba tento kontajner. Hlavný panel a posuvný panel sa priradia každý raz a pri zničení sa pre každý z nich zavolá príslušná funkcia na čistenie. Voliteľným druhým parametrom možno zadať hodnotu štandardne vybraného štítku; ak sa vynechá, vybrané budú všetky.

## Príklad použitia

```js
// Scope priamo generovaný na stránke alebo klonovaný obsahuje .TagFilter a .TlCard[data-tag]
const un = tagFilter(scope)
```

## Dohoda

- Uzly možností `.Opt[data-val]`; prázdny `data-val` znamená všetky; `.OptTxt` je názov štítku, voliteľné `.OptMeta` je počet príspevkov
- Karty `.TlCard[data-tag]` obsahujú slugy štítkov oddelené medzerou
- Vracia funkciu na odinštalovanie; na obsah klonovanej zásuvky ju možno zavolať opakovane, každá s nezávislým filtrovaním
