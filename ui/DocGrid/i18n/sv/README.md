# Responsiv layoutstomme för dokument och sidjustering

Ett responsivt rutnätssystem som enbart bygger på stilar och återanvänder layouttokens från `Lg` för att ge `.PageW` en yttre ram med maximal bredd och konsistent justering, samt layoutregler för tredelade dokument (`.DocGrid`) och tvådelade demonstrationer (`.Col2`).

## Viktiga punkter för anslutning

Importera stilen vid sidans ingångspunkt och placera befintliga noder i ordningen vänster kolumn, huvudinnehåll, innehållsförteckning. Om det saknas innehållsförteckning lägger du till `NoToc` på behållaren, och om det saknas sidokolumn lägger du till `NoSide`. Brytpunktsskifte hanteras av CSS; sidan behöver inte registrera någon lyssnare för fönsterstorlek.

## Användningsexempel

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Beskrivning av stilklasser

- `.PageW`: återanvänder `--w-max` (standard `1360px`) och `--pad-x` för pixeljustering med `.Nav` (sidoelement kräver ingen negativ margin-kompensation)
- `.DocGrid` låter huvudinnehållet ta upp den återstående bredden mellan de två sidokolumnerna. Sidokolumnens maximala bredd är `236px` och innehållsförteckningens maximala bredd är `216px`; de är begränsade till högst `34%` respektive `24%` av behållarens bredd. När skärmens bredd är högst `1100px` döljs den högra `.Toc`, och vid bredd högst `760px` dras vyn ihop till en kolumn.
- `.DocGrid.NoSide`: Tvåkolumnslayout utan vänsternavigering
- `.DocGrid.NoToc`: när ingen innehållsförteckning finns till höger frigörs högerkolumnen så att huvudtexten kan utnyttja återstående bredd (kan kombineras med `.WideSide` och `.NoSide`)
- `.DocGrid.WideSide` ökar sidokolumnens maximala bredd till `252px`, vilket passar för tidslinjekort. När skärmens bredd är högst `1180px` döljs innehållsförteckningen, och vid bredd högst `860px` dras vyn ihop till en kolumn.
- `.Col2` använder Flex för att ge de två `.Col`-kolumnerna lika bredd. När skärmens bredd är högst `900px` staplas kolumnerna vertikalt.
