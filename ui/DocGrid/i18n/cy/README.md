# Cysgodyn ymatebol ar gyfer dogfennau a chynlluniau tudalennau cyd-alinedig

System grid ymatebol ar sail arddulliau yn unig, sy'n aildefnyddio tocynnau cynllun `Lg` i ddarparu ffram allanol cyd-alinedig â lled mwyaf `.PageW`, a safonau cynllun ar gyfer dogfennau tri cholofn (`.DocGrid`) a demos dau golofn (`.Col2`).

## Enghraifft o ddefnydd

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Esboniad o'r dosbarthiadau steil

- `.PageW`：Aildefnyddio `--w-max`（rhagosodedig `1360px`）a `--pad-x`, gan gadw cyd-aliniad pixel-yn-llawn â `.Nav` ar y chwith a'r dde（nid oes angen i gynnwys fel y bar ochr wneud iawndad ychwanegol o fewnnewid negyddol bellach）
- `.DocGrid`: Mae'r tri cholofn yn llenwi `.PageW` yn llawn (`--w-side` + `minmax(0, 1fr)` + `--w-toc`); ar sgriniau cul, caiff `.Toc` dde ei plygu yn awtomatig ac mae'r cynllun yn cael ei gwtogi i un golofn
- `.DocGrid.NoSide`: cynllun dwy golofn pan nad oes llywio chwith
- `.DocGrid.NoToc`: Pan nad oes cyfandrefn dde, rhyddhewch y golofn dde i ganiatáu i'r prif ardal destun ddefnyddio'r lled sy'n weddill (yn cefnogi cyfuniadau â `.WideSide` a `.NoSide`)
- `.DocGrid.WideSide`: Ehangu'r golofn chwith (`--w-side-wide`, yn addas ar gyfer cyfandrefn cardiau amserlen); o dan `860px`, caiff y cynllun ei gwtogi i un golofn
- `.Col2`: cynhwysydd dwy golofn o led cyfartal (defnyddir gyda cholgofnau `.Col`); is na `900px`, mae'n troi'n un golofn
