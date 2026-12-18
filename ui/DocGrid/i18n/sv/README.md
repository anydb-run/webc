# Responsiv layoutstomme för dokument och sidjustering

Ett responsivt rutnätssystem som enbart bygger på stilar och återanvänder layouttokens från `Lg` för att ge `.PageW` en yttre ram med maximal bredd och konsistent justering, samt layoutregler för tredelade dokument (`.DocGrid`) och tvådelade demonstrationer (`.Col2`).

## Användningsexempel

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Beskrivning av stilklasser

- `.PageW`: återanvänder `--w-max` (standard `1360px`) och `--pad-x` för pixeljustering med `.Nav` (sidoelement kräver ingen negativ margin-kompensation)
- `.DocGrid`: tre kolumner som fyller hela `.PageW` (`--w-side` + `minmax(0, 1fr)` + `--w-toc`); på smala skärmar fälls `.Toc` till höger automatiskt in och layouten slås samman till en kolumn
- `.DocGrid.NoSide`: Tvåkolumnslayout utan vänsternavigering
- `.DocGrid.NoToc`: när ingen innehållsförteckning finns till höger frigörs högerkolumnen så att huvudtexten kan utnyttja återstående bredd (kan kombineras med `.WideSide` och `.NoSide`)
- `.DocGrid.WideSide`: breddar vänsterkolumnen (`--w-side-wide`, lämpligt för innehållsförteckningar med tidslinjekort); under `860px` slås layouten samman till en kolumn
- `.Col2`: Behållare för två lika breda kolumner (används tillsammans med underkolumnerna `.Col`), under `900px` kollapsas till en kolumn
