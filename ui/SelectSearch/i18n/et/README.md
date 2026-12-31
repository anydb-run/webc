# Nime, lühendi ja aliase järgi otsimist toetav ühevalikuline rippmenüü

Sisestage märksõna valikute filtreerimiseks, kinnitage nooleklahvide ja Enteriga või valige hiire või puuteekraaniga. Esc tühistab redigeerimise ja taastab eelmise valiku. Sisestusväljalt lahkudes kinnitatakse täielikult vastav sisu automaatselt. Hõljukiht paigutatakse [dropPanel](https://webc.site/zh/ui/dropPanel) abil, pikkade loendite puhul kasutatakse uuesti [Scroll](https://webc.site/zh/ui/Scroll) virtuaalset kerimisriba ning pärast filtreerimist kohandatakse kõrgust vastavalt sisule.

```js
const city = SelectSearch(form)
city.init('Linn', [['tokyo', 'Tokyo'], ['paris', 'Paris']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Lennujaam', [
  ['pudong', 'Shanghai Pudong', 'PVG', ['Shanghai', 'Pudong']],
  ['haneda', 'Tokyo Haneda', 'HND', ['Tokyo', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` kinnitatakse elemendi `dom` sisse. Kui kasutaja kinnitab uue valiku, kutsutakse esile `onChange(value)`. Hõljukiht on vaikimisi sisestusväljaga sama lai, joonduselemendina saab edastada ka vormirea.
- `init(label, item_li, value?)` uuendab silti ja valikuid kohapeal. Iga kirje on `[unikaalne väärtus, nimi, lühend?, aliaste loend?]`, kõik väljad on stringid ja aliaste loend on stringide massiiv. Nimi toetab osalist vastavust, lühend ja aliased eesliite vastavust. Lühendi määramisel kuvatakse valimise järel lühend, nimi hõljub selle kohal.
- Kui `value` jäetakse välja, säilitatakse praegune valik; kehtetu korral valitakse esimene kirje. Tühi loend keelab sisestusvälja. Loendi uuendamisel säilitatakse sisestatav märksõna.
- `input` on algne sisestusväli. `getVal()` tagastab kinnitatud väärtuse, tühja loendi korral tagastab tühja stringi. `isEditing()` näitab, kas praegu on kinnitamata sisestus.
- `setVal(value, notify = false)` seab valiku, vaikimisi ei käivita tagasisidet. Olematut väärtust ignoreeritakse.
- `unmount()` sulgeb hõljukihi ning puhastab sõlmed, kuulajad ja keele tellimused.
