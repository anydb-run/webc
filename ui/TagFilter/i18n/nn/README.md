# Nedtrekksveljar for å filtrere kort etter taggar

Hydrerer `.TagFilter`-nedtrekksmenyen som er rendera direkte på serveren (DOM-strukturen til `ui/Select`) til ein interaktiv `Select`. Når ein tagg er vald, blir `.TlCard` som ikkje samsvarar, og `.TlYear` utan synlege kort, skjult innanfor scope-et.

## Døme på bruk

```js
// Scope-et som er rendera direkte på sida, eller som er klona, inneheld .TagFilter og .TlCard[data-tag]
const un = tagFilter(scope)
```

## Konvensjonar

- Alternativnodane er `.Opt[data-val]`, der tom `data-val` tyder alle; `.OptTxt` er taggnamnet, og valfri `.OptMeta` er talet på innlegg
- Korta `.TlCard[data-tag]` inneheld tagg-slugar skilde med mellomrom
- Returnerer ein avinstalleringsfunksjon; kan kallast på nytt for klona skuffinnhald, slik at kvart innhald blir filtrert uavhengig
