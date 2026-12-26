# Nedtrekksveljar for å filtrere kort etter taggar

Hydrerer `.TagFilter`-nedtrekksmenyen som er rendera direkte på serveren (DOM-strukturen til `ui/Select`) til ein interaktiv `Select`. Når ein tagg er vald, blir `.TlCard` som ikkje samsvarar, og `.TlYear` utan synlege kort, skjult innanfor scope-et.

## Viktige punkt ved integrering

Send `tagFilter(scope)` rot-elementet som inneheld både filterfeltet og tidslinjekortet. Filteret påverkar berre denne behaldaren. Bind hovudfeltet og skuffa éin gong kvar, og kall den respektive oppryddingsfunksjonen når dei blir øydelagde. Ein valfri andre parameter kan angi verdien til den initialt valde etiketten; om han utelatast, blir alle valde.

## Døme på bruk

```js
// Scope-et som er rendera direkte på sida, eller som er klona, inneheld .TagFilter og .TlCard[data-tag]
const un = tagFilter(scope)
```

## Konvensjonar

- Alternativnodane er `.Opt[data-val]`, der tom `data-val` tyder alle; `.OptTxt` er taggnamnet, og valfri `.OptMeta` er talet på innlegg
- Korta `.TlCard[data-tag]` inneheld tagg-slugar skilde med mellomrom
- Returnerer ein avinstalleringsfunksjon; kan kallast på nytt for klona skuffinnhald, slik at kvart innhald blir filtrert uavhengig
