# Dropdown-vælger til at filtrere kort efter tag

Hydrater den server-side-renderede `.TagFilter`-dropdown (`ui/Select`-DOM-strukturen) til en interaktiv `Select`. Når en tag vælges, skjules de `.TlCard`, der ikke matcher, samt de `.TlYear`, som ikke har nogen synlige kort, inden for scope'et.

## Brugs-eksempel

```js
// Scope'et, som er server-side-renderet eller klonet, indeholder .TagFilter og .TlCard[data-tag]
const un = tagFilter(scope)
```

## Konventioner

- Optionsnoden `.Opt[data-val]`; en tom `data-val` betyder alle; `.OptTxt` er tag-navnet, og valgfrit `.OptMeta` angiver antallet af indlæg
- Kortet `.TlCard[data-tag]` indeholder tag-slugs adskilt med mellemrum
- Returnerer en afinstallationsfunktion; kan kaldes igen for indholdet i den klonede skuffe, så hver skuffe filtrerer uafhængigt
