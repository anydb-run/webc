# Skeleto por respondeca dokumento kaj alineita paĝa aranĝo

Pure stila respondeca grila sistemo, kiu reuzas la aranĝajn ĵetonojn `Lg` por provizi maksimum-larĝan alinean kadron `.PageW`, tri-kolonan dokumentan (`.DocGrid`) kaj du-kolonan prezentan (`.Col2`) aranĝspecifon.

## Ĉefaj punktoj por enkonduko

En la enirejo de la paĝo importu la stilojn kaj metu la ekzistantajn nodojn laŭ la sinsekvo: maldekstra flankstrio, ĉefa enhavo, enhavtabelo. Se enhavtabelo mankas, aldonu `NoToc` al la ujo; se flankstrio mankas, aldonu `NoSide`. La ŝanĝo inter rompopunktoj estas traktata de CSS, do la paĝo ne bezonas registri aŭskultilon por fenestra grandeco.

## Ekzemploj de uzo

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Klarigoj pri stilaj klasoj

- `.PageW`：reuzas `--w-max` (defaŭlte `1360px`) kaj `--pad-x`, kaj restas kunlinia kun `.Nav` laŭ pikseloj maldekstre kaj dekstre (flankpanelo kaj simila enhavo ne plu bezonas kompenson per negativa ekstera marĝeno)
- `.DocGrid` igas la ĉefan enhavon okupi la restantan larĝon inter la du flankstrioj. La maksimuma larĝo de la flankstrio estas `236px`, tiu de la enhavtabelo estas `216px`, kaj ili estas limigitaj respektive al `34%` kaj `24%` de la larĝo de la ujo. Kiam la larĝo de la vidkampo ne superas `1100px`, la dekstra `.Toc` estas kaŝita; kiam ĝi ne superas `760px`, la aranĝo kunpremiĝas al unu strio.
- `.DocGrid.NoSide`: dukolona aranĝo sen la maldekstra navigilo
- `.DocGrid.NoToc`: Kiam mankas dekstra enhavlisto, la dekstra kolono liberiĝas, permesante al la ĉefa teksta areo uzi la restantan larĝon (subtenas kombinon kun `.WideSide`, `.NoSide`)
- `.DocGrid.WideSide` pliigas la maksimuman larĝon de la flankstrio al `252px`, kio taŭgas por tempoliniaj kartoj. Kiam la larĝo de la vidkampo ne superas `1180px`, la enhavtabelo estas kaŝita; kiam ĝi ne superas `860px`, la aranĝo kunpremiĝas al unu strio.
- `.Col2` uzas Flex por igi la du subkolumnojn `.Col` egallarĝaj. Kiam la larĝo de la vidkampo ne superas `900px`, la du kolumnoj estas aranĝitaj vertikale.
