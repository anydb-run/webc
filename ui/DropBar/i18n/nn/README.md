# Rad med adaptive ikonknappar

Køyr `webc add DropBar`. Knappraden viser ei rekkje runde ikon i rekkjefølgje. Når det ikkje er nok plass, viser den siste plassen ei trekantknapp. Trykkjer du på han, blir [DropGrid](https://webc.site/zh/ui/DropGrid) opna. Når behaldaren blir breiare, kjem fleire knappar tilbake i raden.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Fleire innloggingsmåtar', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` tek imot ein behaldar, ei liste over `[callback, ikonklasse]` og ein valfri stilklasse for knappraden. Ikonstilen, til dømes `.Google > .Ico`, verkar både i raden og i panelet.
- `init(title, label_li, aria_li?)` stiller inn skjermlesarnamnet for utvidingsknappen, teksten i panelet og valfri skjermlesartekst for knappane i raden. Dersom det tredje argumentet blir utelaten, blir teksten i panelet brukt på nytt.
- `unmount()` bryt høyringa etter storleik, stengjer popupen og fjernar knappen.
