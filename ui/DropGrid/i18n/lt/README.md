# Automatiškai išdėstomas piktogramų meniu

Paleiskite `webc add DropGrid`. Apvalus trikampis mygtukas išskleidžia piktogramų skydelį, tinkamą įrankių juostai ir prisijungimo iššokančiajai lentelei. Skydelis pagal konteinerio plotį, laisvą ekrano erdvę ir ilgiausią žymuo renkasi eilučių ir stulpelių skaičių; paskutinė eilutė centruota. Kai aukštis nepakankamas, galima slinkti.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Daugiau veiksmų', ['Kopijuoti', 'Dalytis'])
```

- `DropGrid(dom, item_li, cls?)` išdėsto piktogramas pagal `dom` plotį. `cls` – suaktyvinimo mygtuko stilius; pagal nutylėjimą – `BtnC`.
- Kiekvienas elementas yra `[atšakos funkcija, piktogramos klasės pavadinimas]`; piktograma nustatoma per `.CopyIcon > .Ico`. `init(title, label_li)` sinchroniškai atnaujina mygtuko ekrano skaitytuvo pavadinimą ir parinkčių tekstą; jau išskleistas skydelis išmatuojamas iš naujo.
- Krypties klavišais galima perjungti eilutes arba judėti į kairę ir dešinę; Enter atlieka veiksmą, o Esc suskleidžia meniu ir grąžina fokusą mygtukui. Komponentas naudoja [DropMenu](https://webc.site/zh/ui/DropMenu) pozicionavimo ir uždarymo logiką. Prieš pašalinant iškvieskite `unmount()`.
- Jei dalį mygtukų reikia rodyti tiesiogiai lauke, naudokite [DropBar](https://webc.site/zh/ui/DropBar).
