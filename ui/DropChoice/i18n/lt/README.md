# Vienos parinkties išskleidžiamasis meniu su strėle

Paleidžiama `webc add DropChoice`. Tinka vieno režimo keitimui šalia fiksuoto pavadinimo. Dabartinis elementas rodomas mėlynu tekstu ir kairėje esančia SVG strėle; išskleidus meniu, dėmesys nukreipiamas į dabartinį elementą.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Prisijungimas telefonu', ['Prisijungimas slaptažodžiu', 'Prisijungimas SMS'], 0)
```

- `DropChoice(dom, pick_li, cls?)` nuosekliai priima parinkčių grąžinamuosius kvietimus, o mygtuko numatytoji išvaizda – `BtnIco`.
- `init(title, label_li, index?)` nustato ekrano skaitytuvo pavadinimą, parinkčių tekstą ir pasirinkto elemento indeksą, pradedant nuo 0. Pirmą kartą pagal numatytuosius pasirenkamas pirmasis elementas. Keičiant kalbą, praleidus indeksą, pasirinkimas išlieka.
- Pasirinkus, meniu susitraukia ir sukeliamas atitinkamas grąžinamasis kvietimas. Aukštyn ir žemyn rodyklėmis perkeliamas dėmesys, Esc atšaukia. `unmount()` pašalina mygtuką, skydelį ir klausytojus.
- Vienkartinėms operacijoms naudokite [DropMenu](https://webc.site/zh/ui/DropMenu), o piktogramų tinkleliui – [DropGrid](https://webc.site/zh/ui/DropGrid).
