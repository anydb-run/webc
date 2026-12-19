# Aŭtomate ordigita ikona menuo

Rulu `webc add DropGrid`. La ronda triangula butono malfermas ikonpanelon, taŭgan por ilobreto kaj ensaluta ŝprucfenestro. La panelo elektas la nombron de vicoj kaj kolumnoj laŭ la larĝo de la ujo, la restanta spaco de la vidkampo kaj la plej longa etikedo; la lasta vico estas centrita. Se la alteco ne sufiĉas, eblas ruli.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Pli da agoj', ['Kopii', 'Dividi'])
```

- `DropGrid(dom, item_li, cls?)` ordigas la ikonojn laŭ la larĝo de `dom`. `cls` estas la stilo de la aktiviga butono, defaŭlte `BtnC`.
- Ĉiu elemento estas `[retokado, ikona klasnomo]`; la ikono estas agordita per `.CopyIcon > .Ico`. `init(title, label_li)` sinkrone ĝisdatigas kaj la legoskripan nomon de la butono kaj la tekston de la opcioj; jam malfermita panelo estos remezurita.
- La direktiloj movas la elekton inter vicoj aŭ maldekstren-dekstren; Enigo plenumas la agon, kaj Esc fermas la panelon kaj redonas la fokuson al la butono. La komponanto reuzas la poziciigan kaj fermadan logikon de [DropMenu](https://webc.site/zh/ui/DropMenu). Antaŭ forigo, voku `unmount()`.
- Se necesas rekte montri kelkajn butonojn ekstere, uzu [DropBar](https://webc.site/zh/ui/DropBar).
