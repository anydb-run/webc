# Underrubrik för sektion med blå ring

En lättvikts sektionsrubrik markerad med en `#0071e3` blå, ihålig ring, som stöder montering av en extra kontrollplugg på höger sida.

## Användningsexempel

```js
const [setTitle, unmount] = O(section_el, 'Komponentdokumentation')
```

## Parametrar och returvärden

- `dom`: Värdnoden för montering
- `title`: Rubriktext
- `rightRender(extra)`: Valbar renderingsfunktion för högerpluggen, kan returnera en städningsfunktion
- Returnerar `[setTitle, unmount]`: funktion för att uppdatera rubriken samt städningsfunktion för avmontering
