# Spustni seznam za filtriranje kartic po oznakah

Hydratirajte spustni seznam `.TagFilter`, ki ga strežnik neposredno izpostreže (DOM-struktura `ui/Select`), v interaktiven `Select`. Po izbiri oznake skrijte `.TlCard`, ki se ne ujemajo, ter `.TlYear` brez vidnih kartic znotraj obsega.

## Ključne točke vključitve

Funkciji `tagFilter(scope)` podajte korensko vozlišče, ki hkrati vsebuje vrstico filtrov in kartice časovnice. Filtriranje vpliva samo na ta vsebnik. Glavna vrstica in predal naj bosta vezana po enkrat, ob uničenju pa pokličite vsak svojo čistilno funkcijo. Neobvezni drugi parameter določa začetno izbrano vrednost oznake; če ga izpustite, so izbrane vse.

## Primer uporabe

```js
// Obseg, dobljen s stranjo ali kloniranjem, vsebuje .TagFilter in .TlCard[data-tag]
const un = tagFilter(scope)
```

## Konvencije

- Možnosti so elementi `.Opt[data-val]`; prazen `data-val` pomeni vse. `.OptTxt` vsebuje ime oznake, opcionalno pa je `.OptMeta` s številom objav.
- Kartice `.TlCard[data-tag]` vsebujejo liste slugov oznak, ločenih s presledki.
- Vrne funkcijo za raznamestitev; na vsebino iz kloniranega predala jo je mogoče znova klicati, pri čemer vsak deluje neodvisno.
