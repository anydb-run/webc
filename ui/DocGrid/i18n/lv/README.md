# Atsaucīgu dokumentu un lapu līdzināta izkārtojuma skelets

Tīri stilu atsaucīga režģa sistēma, kas atkārtoti izmanto `Lg` izkārtojuma marķierus, nodrošinot `.PageW` maksimālā platuma līdzinātu rāmi, trīs kolonnu dokumenta (`.DocGrid`) un divu kolonnu demonstrācijas (`.Col2`) izkārtojuma standartus.

## Lietošanas piemēri

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Stila klašu apraksts

- `.PageW`：Atkārtoti izmantot `--w-max` (noklusējuma vērtība `1360px`) un `--pad-x`, nodrošinot precīzu izlīdzināšanu pa labi un pa kreisi ar `.Nav` (sānu panelim un citiem elementiem vairs nav nepieciešama kompensācija ar negatīvu ārējo malu).
- `.DocGrid`: trīs kolonnas aizpilda visu `.PageW` (`--w-side` + `minmax(0, 1fr)` + `--w-toc`), šaurā ekrānā automātiski sakļauj labo `.Toc` un pārvērš vienā kolonnā
- `.DocGrid.NoSide`: divu kolonnu izkārtojums bez kreisās navigācijas
- `.DocGrid.NoToc`: ja labajā pusē nav satura rādītāja, atbrīvo labo kolonnu, ļaujot galvenajai tekstuālajai daļai izmantot atlikušo platumu (atbalsta kombināciju ar `.WideSide`, `.NoSide`)
- `.DocGrid.WideSide`: paplašina kreiso kolonnu (`--w-side-wide`, piemērots laika līnijas karšu satura rādītājam), zem `860px` sakļauj vienā kolonnā
- `.Col2`: divu vienāda platuma kolonnu konteiners (lietojams kopā ar apakškolonnām `.Col`); zem `900px` tiek samazināts par vienu kolonnu
