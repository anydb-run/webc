# Stiloj de nombraj emblemoj kaj stataj pilloj

Plena-stila vitroforma mikro-pilola emblemo (`.Badge`), kunhavas la vitran surfacon (`--bg-ctl`), harfinan randon kaj mildajn ombrojn kun `.BtnC`/`.BtnP`; defaŭlte monospacigita cifera aranĝo; internaj semantikaj variantoj por norma, ĉefkolora, sukcesa kaj averta.

## Ekzemploj de uzo

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Priskribo de stilklasoj

- `.Badge`: baza vitroforma kalkula pilolo (alta je `20px`), aktiviganta `tabular-nums` monospacajn ciferojn
- `.Badge.Main`: ĉefkolora kontura teksetikedo
- `.Badge.Ok`: verda kontura teksetikedo
- `.Badge.Err`: ruĝa kontura teksetikedo
