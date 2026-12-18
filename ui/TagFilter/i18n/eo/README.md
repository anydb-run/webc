# Subĵeta elektilo por filtrado de kartoj laŭ etikedoj

Hydrati la de la servilo rekte generitan subĵetan menuon `.TagFilter` (la DOM-strukturo de `ui/Select`) en interaktivan `Select`; post elekto de etikedo, kaŝu en la skopo la nesamajn `.TlCard`-elementojn kaj la `.TlYear`-elementojn sen videblaj kartoj.

## Ekzemplo de uzo

```js
// La skopo, rekte generita de la paĝo aŭ el klonita versio, enhavas .TagFilter kaj .TlCard[data-tag]
const un = tagFilter(scope)
```

## Konvencioj

- Elektaj nodoj estas `.Opt[data-val]`; malplena `data-val` signifas "ĉiujn"; `.OptTxt` estas la nomo de la etikedo, kaj opce `.OptMeta` indikas la nombron de artikoloj
- Kartoj estas `.TlCard[data-tag]`, kie la valoro estas spacseparitaj etikedaj slug-oj
- Returnu malmuntan funkcion; oni povas denove voki ĝin por la klonita enhavo de la tirkesto, kaj ĉiu filtrados sendepende
