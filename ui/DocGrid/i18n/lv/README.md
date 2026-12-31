# Atsaucīgu dokumentu un lapu līdzināta izkārtojuma skelets

Tīri stilu atsaucīga režģa sistēma, kas atkārtoti izmanto `Lg` izkārtojuma marķierus, nodrošinot `.PageW` maksimālā platuma līdzinātu rāmi, trīs kolonnu dokumenta (`.DocGrid`) un divu kolonnu demonstrācijas (`.Col2`) izkārtojuma standartus.

## Pievienošanas pamatpunkti

At lapas ieejas punktu importējiet stilus un ievietojiet tos esošajos mezglos šādā secībā: kreisā sānjosla, galvenais saturs, satura rādījums. Ja satura rādījuma nav, pievienojiet konteinerim `NoToc`; ja sānjoslas nav, pievienojiet `NoSide`. Pārslēgšanos starp pārtraukuma punktiem pārvalda CSS, tāpēc lapai nav jāreģistrē skatloga izmēra maiņas klausītājs.

## Lietošanas piemēri

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Stila klašu apraksts

- `.PageW`：Atkārtoti izmantot `--w-max` (noklusējuma vērtība `1360px`) un `--pad-x`, nodrošinot precīzu izlīdzināšanu pa labi un pa kreisi ar `.Nav` (sānu panelim un citiem elementiem vairs nav nepieciešama kompensācija ar negatīvu ārējo malu).
- `.DocGrid` nodrošina, ka galvenais saturs aizņem atlikušo platumu starp abām sānjoslām. Sānjoslas maksimālais platums ir `236px`, satura rādījuma — `216px`; tie ir ierobežoti attiecīgi līdz `34%` un `24%` no konteinera platuma. Ja skatloga platums nepārsniedz `1100px`, labā sānjosla `.Toc` tiek paslēpta; ja nepārsniedz `760px`, izkārtojums tiek samazināts līdz vienai kolonnai.
- `.DocGrid.NoSide`: divu kolonnu izkārtojums bez kreisās navigācijas
- `.DocGrid.NoToc`: ja labajā pusē nav satura rādītāja, atbrīvo labo kolonnu, ļaujot galvenajai tekstuālajai daļai izmantot atlikušo platumu (atbalsta kombināciju ar `.WideSide`, `.NoSide`)
- `.DocGrid.WideSide` palielina sānjoslas maksimālo platumu līdz `252px`, kas atbilst laika līnijas kartītēm. Ja skatloga platums nepārsniedz `1180px`, satura rādījums tiek paslēpts; ja nepārsniedz `860px`, izkārtojums tiek samazināts līdz vienai kolonnai.
- `.Col2` ar Flex liek abām apakškolonnām `.Col` būt vienāda platuma. Ja skatloga platums nepārsniedz `900px`, abas kolonnas tiek izvietotas vertikāli.
