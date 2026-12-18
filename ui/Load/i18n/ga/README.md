# Beochan lódála CSS glan

Comhpháirt éadrom bheochana lódála fáinneach atá bunaithe ar chomharthaí dearaidh `Lg` agus curtha i bhfeidhm le stíl amháin; úsáideann sí scála liath neodrach measartha de réir réamhshocraithe (is féidir é a shárú le `--c-load`), oiríonn sí go huathoibríoch do shocruithe beochana laghsaithe, agus ní onnmhairíonn sí aon JS ag am rith.

## Sampla úsáide

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Cur síos ar ranganna stíle

- `.Load`: Táscaire lódála fáinneach `24x24px` réamhshocraithe
- `.Load.Sm`: Táscaire dlúth `16x16px` atá oiriúnach d’úsáid inlíne nó i gcnaipí
- `.Load.Big`: Táscaire lódála suntasach `36x36px`
- `.LoadBox`: Coimeádán sealadach lárnaithe (airde íosta réamhshocraithe `120px`), a úsáidtear go minic chun áit a choinneáil sula ndéantar ábhar asincrónach a chur isteach
