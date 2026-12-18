# Skeleto por respondeca dokumento kaj alineita paĝa aranĝo

Pure stila respondeca grila sistemo, kiu reuzas la aranĝajn ĵetonojn `Lg` por provizi maksimum-larĝan alinean kadron `.PageW`, tri-kolonan dokumentan (`.DocGrid`) kaj du-kolonan prezentan (`.Col2`) aranĝspecifon.

## Ekzemploj de uzo

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Klarigoj pri stilaj klasoj

- `.PageW`：reuzas `--w-max` (defaŭlte `1360px`) kaj `--pad-x`, kaj restas kunlinia kun `.Nav` laŭ pikseloj maldekstre kaj dekstre (flankpanelo kaj simila enhavo ne plu bezonas kompenson per negativa ekstera marĝeno)
- `.DocGrid`: Tri kolonoj plenigas `.PageW` (`--w-side` + `minmax(0, 1fr)` + `--w-toc`), ĉe malvastaj ekranoj la dekstra `.Toc` aŭtomate faldiĝas kaj la aranĝo kuntiriĝas al unu kolono
- `.DocGrid.NoSide`: dukolona aranĝo sen la maldekstra navigilo
- `.DocGrid.NoToc`: Kiam mankas dekstra enhavlisto, la dekstra kolono liberiĝas, permesante al la ĉefa teksta areo uzi la restantan larĝon (subtenas kombinon kun `.WideSide`, `.NoSide`)
- `.DocGrid.WideSide`: Larĝigas la maldekstran kolonon (`--w-side-wide`, taŭga por tempolinia karta enhavlisto), sub `860px` ĝi kuntiriĝas al unu kolono
- `.Col2`: dukolona ujo kun egalaj larĝoj (uzata kune kun subkolumnoj `.Col`); sub `900px` kunfaldiĝas al unu kolono
