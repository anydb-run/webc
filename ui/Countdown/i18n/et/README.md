# Ringikujuline tagasilugemine

Must ringikaar lüheneb aja möödudes ning ringi keskel kuvatakse järelejäänud sekundite arv. Seda saab kasutada nii nupu teksti kõrval kui ka iseseisvalt.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` tagastab käivitamis- ja desinstallimisfunktsiooni. Käivitamisel kutsutakse funktsiooni kohe tagasi, seejärel uuendatakse seda iga sekundi järel. Lõpetamisel kutsutakse tagasi väärtusega `0` ja ring peidetakse.
- `init(seconds, end?)` võtab vastu sekundite koguarvu ja valikulise lõppaja ajatempli millisekundites. Kui lõppaja välja jäetakse, algab lugemine praegusest hetkest. Juba käimasoleva tagasilugemise jätkamiseks edastage varasem sekundite koguarv ja lõppaja; ringikaar säilitab oma praeguse edenemise.
- Uuesti `init`-i kutsumine asendab eelmise tagasilugemise. `init(0)` lõpetab tagasilugemise kohe ning `unmount()` kustutab taimerit ja eemaldab ringi.
