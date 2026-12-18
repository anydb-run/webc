# Hilbijartina dropdownê ji bo parzûnkirina kartan li gorî etîketan

Dropdowna `.TagFilter` ya rasterast ji aliyê serverê ve dayî (avahiya DOM-ê ya `ui/Select`) bihîvre bike û bike `Select`-eke interaktîf; piştî hilbijartina etîketê, `.TlCard`-ên ku di scope-ê de naguncin û `.TlYear`-ên ku kartên dîtinbar nînin veşêre.

## Mînaka bikaranînê

```js
// Di scope-ê de ku rasterast ji rûpelê ve hatî dayîn an jî klonekirin, .TagFilter û .TlCard[data-tag] hene
const un = tagFilter(scope)
```

## Peyman

- Girêkên vebijarkan `.Opt[data-val]` in; `data-val`-a vala tê wateya hemûyan; `.OptTxt` navê etîketê ye, û `.OptMeta` (hejmara gotaran) vebijarkî ye
- Kartên `.TlCard[data-tag]` slugên etîketan in ku bi valahiyê ji hev hatine veqetandin
- Fonksiyona paqijkirinê vegerîne; naveroka drawer-a klonekirî dikare careke din were gazîkirin, û her yek bi serê xwe parzûn dike
