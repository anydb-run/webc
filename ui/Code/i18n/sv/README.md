# Ljus kodvisningsbehållare med ett-klick-kopiering

Ljusa kodblock och enkla kommandofält med subtil gradient och glasliknande textur, med inbyggd `Copy`-ikon för kopiering.

## Användningsexempel

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parametrar och returvärden

- `dom`: Värdnoden där komponenten monteras
- `textGet`: Kodsträng eller en funktion som returnerar en sträng `() => string`
- `lang`: Valfri språkindikator
- `inline`: Aktivera kompakt kommandoläge för en rad, standard `false`
- Returnerar `[setText, unmount]`: funktion för innehållsuppdatering respektive avmontering och städning
