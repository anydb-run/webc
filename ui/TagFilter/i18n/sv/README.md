# Rullgardinsmeny för att filtrera kort efter tagg

Hydratera den serverrenderade `.TagFilter`-rullgardinsmenyn (DOM-strukturen för `ui/Select`) till en interaktiv `Select`. När en tagg väljs döljs `.TlCard` som inte matchar inom scope samt `.TlYear` utan synliga kort.

## Viktiga punkter för anslutning

Skicka en rotnod som samtidigt innehåller filterfältet och tidslinjekortet till `tagFilter(scope)`. Filtreringen påverkar endast den behållaren. Huvudfältet och lådan binds en gång vardera, och vid förstöring anropas respektive rensningsfunktion. En valfri andra parameter anger det initialt valda etikettvärdet; utelämnas den väljs alla.

## Användningsexempel

```js
// Scope som serverrenderas eller klonas innehåller .TagFilter och .TlCard[data-tag]
const un = tagFilter(scope)
```

## Konventioner

- Alternativnod `.Opt[data-val]`; tom `data-val` betyder alla. `.OptTxt` är taggnamnet, valfritt `.OptMeta` är antalet inlägg
- Kortet `.TlCard[data-tag]` innehåller mellansagsseparerade tagg-slugs
- Returnerar en avinstalleringsfunktion. Kan anropas igen för klonade dragskåpsinnehåll; varje instans filtrerar oberoende
