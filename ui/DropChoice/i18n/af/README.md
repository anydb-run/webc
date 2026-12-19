# Pylet-keuse-afrollys

Voer `webc add DropChoice` uit. Geskik om een modus langs 'n vaste opskrif te skakel. Die huidige item word met blou teks en 'n SVG-pyl aan die linkerkant vertoon; wanneer die lys weer oopgemaak word, val die fokus op die huidige item.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Mobiele aanmelding', ['Wagwoord-aanmelding', 'SMS-aanmelding'], 0)
```

- `DropChoice(dom, pick_li, cls?)` ontvang opsie-terugroeie in volgorde; die verstelstyl van die ontketeningsknoppie is `BtnIco`.
- `init(title, label_li, index?)` stel die skermlesernaam, opsieteks en die gekose indeks (vanaf nul) in. Die eerste item word verstek gekies. Wanneer die taal verander word, kan die indeks weggelaat word om die keuse te behou.
- Nadat iets gekies is, word die lys toegemaak en die ooreenstemmende terugroep aangeroep. Gebruik die pyltjies op en af om die fokus te verskuif; Esc breek af. `unmount()` verwyder die knoppie, paneel en luisteraars.
- Gebruik [DropMenu](https://webc.site/zh/ui/DropMenu) vir eenmalige bedrywighede en [DropGrid](https://webc.site/zh/ui/DropGrid) vir ikoonroosters.
