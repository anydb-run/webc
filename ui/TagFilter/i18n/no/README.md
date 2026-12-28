# Nedtrekksvelger for å filtrere kort etter tagg

Hydratiser den servergenererte `.TagFilter`-nedtrekkslisten (DOM-strukturen for `ui/Select`) til en interaktiv `Select`. Når en tagg velges, skjules `.TlCard`-elementer som ikke samsvarer, samt `.TlYear`-elementer uten synlige kort innenfor scope-en.

## Viktige punkter ved tilkobling

Send rot-elementet som inneholder både filterlinjen og tidslinjekortene, inn til `tagFilter(scope)`. Filteret påvirker bare denne beholderen. Hovedkolonnen og skuffen bindes én gang hver, og ved ødeleggelse kalles deres respektive oppryddingsfunksjoner. Et valgfritt andre parameter angir den initialt valgte etikettverdien; utelates det, velges alle.

## Brukeksempel

```js
// Scope-en som genereres direkte på siden eller klones, inneholder .TagFilter og .TlCard[data-tag]
const un = tagFilter(scope)
```

## Konvensjoner

- Alternativnodene er `.Opt[data-val]`. En tom `data-val` betyr «alle». `.OptTxt` inneholder taggnavnet, og det valgfrie `.OptMeta` viser antall artikler.
- Kortene `.TlCard[data-tag]` inneholder tagg-slugger atskilt med mellomrom.
- Returnerer en avinstalleringsfunksjon. Funksjonen kan kalles igjen på kloneded innhold i skuffen, og hver instans filtrerer uavhengig.
