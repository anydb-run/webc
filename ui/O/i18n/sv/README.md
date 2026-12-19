# Underrubrik för sektion med blå ring

En lättvikts sektionsrubrik markerad med en `#0071e3` blå, ihålig ring, som stöder montering av en extra kontrollplugg på höger sida.

## Viktiga punkter för anslutning

Skicka endast `O(dom, title)` för att generera en underrubrik. Om du behöver placera åtgärdsknappar till höger, ange `rightRender(extra)` och returnera avbindningsfunktionen som returvärdet så att rubrikkomponenten kan städa upp. `setTitle(text)` behåller innehållet till höger när rubriken uppdateras.

## Användningsexempel

```js
const [setTitle, unmount] = O(section_el, 'Komponentdokumentation')
```

## Parametrar och returvärden

- `dom`: Värdnoden för montering
- `title`: Rubriktext
- `rightRender(extra)`: Valbar renderingsfunktion för högerpluggen, kan returnera en städningsfunktion
- Returnerar `[setTitle, unmount]`: funktion för att uppdatera rubriken samt städningsfunktion för avmontering
