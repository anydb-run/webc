# Ljus kodvisningsbehållare med ett-klick-kopiering

Ljusa kodblock och enkla kommandofält med subtil gradient och glasliknande textur, med inbyggd `Copy`-ikon för kopiering.

## Viktiga punkter för anslutning

Använd `Code(dom, text)` när du endast ska visa en textbit. Språkimhet och inline-läge kan utelämnas. När kommandot ändras anropar du direkt `setText(next)` och kopieringsknappen läser det uppdaterade innehållet. Anropa `unmount()` när du tar bort ett kodblock för att även städa upp kopieringsinteraktionen.

## Användningsexempel

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parametrar och returvärden

- `dom`: Värdnoden där komponenten monteras
- `text`: Initial kodsträng, som senare uppdateras på plats med `setText(text)`
- `lang`: Valfri språkindikator
- `inline`: Aktivera kompakt kommandoläge för en rad, standard `false`
- Returnerar `[setText, unmount]`: funktion för innehållsuppdatering respektive avmontering och städning
- När en befintlig kodnod finns, använd den namngivna exporten `codeCopy(root, code)` för att lägga till en kopieringsknapp i behållaren. Genom att anropa den returnerade städfunktionen kan knappen tas bort medan den ursprungliga koden bevaras.
