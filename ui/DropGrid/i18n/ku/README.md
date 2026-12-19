# Menüya îkonan a bi awayê xweber rêkxistî

Bixwînin `webc add DropGrid`. Bişkojka goşeyî ya dorveger panela îkonan vedike; ji bo şûrê amûran û pencereya ketina hesabê guncaw e. Panel li gorî firehiya konteynerê, valahiya mayî ya dîmenderê û dirêjtirîn nîşanê hejmara rêz û stûnan hilbijêre; rêza dawî di navendê de ye. Ger bilindahî têr neke, dikare were skrolkirin.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Kariyên din', ['Kopîkirin', 'Parvekirin'])
```

- `DropGrid(dom, item_li, cls?)` bi firehiya `dom` îkonan rêk dixe. `cls` şêwaza bişkojka çalakker e; bi awayê bingehîn `BtnC` e.
- Her hêman ji `[gergirtin, navê klasa îkonê]` pêk tê; îkon bi `.CopyIcon > .Ico` tê danîn. `init(title, label_li)` navê xwendina ekranê û naveroka vebijarkan a bişkojkan bi awayekî hevdem nû dike; panela ku berê hatiye vekirin ji nû ve tê pîvandin.
- Tîpên alîyan di navbera rêzan de an jî çep û rast dihewînin; Enter pêk tîne, Esc jî panelê kom dike û fokusê vedigîne bişkojka. Ev pêkhate mantiqa cihdayîn û girtinê ya [DropMenu](https://webc.site/zh/ui/DropMenu) ji nû ve bi kar tîne. Berî rakirinê `unmount()` bixwînin.
- Ger hewce be ku hin bişkojk rasterast li derve werin nîşandan, [DropBar](https://webc.site/zh/ui/DropBar) bi kar bînin.
