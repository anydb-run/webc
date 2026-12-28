# Automaatselt paigutuv ikoonimenüü

Käivitage `webc add DropGrid`. Ümmargune kolmnurkne nupp avab ikoonipaneeli, mis sobib tööriistaribadele ja sisselogimisakendele. Paneel valib ridade ja veergude arvu konteineri laiuse, vaateakna vaba ruumi ning pikima sildi põhjal; viimane rida on tsentreeritud. Kui kõrgust ei piisa, on paneel keritav.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Lisatoimingud', ['Kopeeri', 'Jaga'])
```

- `DropGrid(dom, item_li, cls?)` paigutab ikoonid `dom` laiuse põhjal. `cls` on käivituspulbi stiil, vaikimisi `BtnC`.
- Iga element on kujul `[tagasiside, ikooni klassinimi]` ning ikoon seatakse `.CopyIcon > .Ico` kaudu. `init(title, label_li)` uuendab sünkroonselt pulbi ekraanilugeja nime ja valikute teksti; juba avatud paneel mõõdendatakse uuesti.
- Suunanupud liiguvad ridade vahel või vasakule-paremale, Enter täidab toimingut ja Esc sulgeb menüü, tagastades fookuse nupule. Komponent kasutab positsioneerimise ja sulgemise loogikat komponendist [DropMenu](https://webc.site/zh/ui/DropMenu). Enne eemaldamist kutsuge välja `unmount()`.
- Kui osad nupud peaksid olema otse nähtavad, kasutage [DropBar](https://webc.site/zh/ui/DropBar).
