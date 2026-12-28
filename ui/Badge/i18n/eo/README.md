# Stiloj de nombraj emblemoj kaj stataj pilloj

Pure-stila duontravidebla vitra miniatura pilola insigno (`.Badge`), kunigante palajn pastelajn fonojn, delikatajn borderojn kaj subtilan supran brilon, implicite uzas `11px` egallarĝan ciferan tipografion kaj enhavas kvin semantikajn variantojn: norma, ĉefa, sukceso, averta kaj erara.

## Ĉefaj punktoj de aliro

Post enkonduko de la stilo, aldonu `Badge` al la nombrada nodo. Por ĝisdatigi la nombron, rekte ŝanĝu la tekston; por ŝanĝi la staton, anstataŭigu per klasoj kiel `Ok`, `Err` kaj aliaj, sen bezono de inicialigo aŭ abonado. Kiam koloro estas uzata por esprimi staton, samtempe konservu ankaŭ tekstan klarigon.

## Ekzemploj de uzo

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Priskribo de stilklasoj

- `.Badge`: baza vitra kalkula pilolo (`20px` alta, `11px` tipara grandeco), ebligante `tabular-nums` egallarĝajn ciferojn
- `.Badge.Main`: ĉefkolora pala pastela fono kaj bordero-etikedo
- `.Badge.Ok`: verda pala pastela fono kaj bordero-etikedo
- `.Badge.Warn`: sukcena pala pastela fono kaj bordero-etikedo
- `.Badge.Err`: ruĝa pala pastela fono kaj bordero-etikedo
