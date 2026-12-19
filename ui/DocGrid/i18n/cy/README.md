# Cysgodyn ymatebol ar gyfer dogfennau a chynlluniau tudalennau cyd-alinedig

System grid ymatebol ar sail arddulliau yn unig, sy'n aildefnyddio tocynnau cynllun `Lg` i ddarparu ffram allanol cyd-alinedig â lled mwyaf `.PageW`, a safonau cynllun ar gyfer dogfennau tri cholofn (`.DocGrid`) a demos dau golofn (`.Col2`).

## Pwyntiau allweddol cysylltu

Ar fynedfa'r dudalen, mewnforiwch y steil a gosodwch y nodau presennol yn y drefn: bar ochr chwith, prif gynnwys, taflen gynnwys. Os nad oes taflen gynnwys, rhoddwch `NoToc` ar y cynhwysydd; os nad oes bar ochr, rhoddwch `NoSide`. Caiff pwyntiau torri eu trin gan CSS; nid oes angen i'r dudalen gofrestru gwrando ar newid maint y ffenestr.

## Enghraifft o ddefnydd

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Esboniad o'r dosbarthiadau steil

- `.PageW`：Aildefnyddio `--w-max`（rhagosodedig `1360px`）a `--pad-x`, gan gadw cyd-aliniad pixel-yn-llawn â `.Nav` ar y chwith a'r dde（nid oes angen i gynnwys fel y bar ochr wneud iawndad ychwanegol o fewnnewid negyddol bellach）
- Mae `.DocGrid` yn sicrhau bod y prif gynnwys yn cymryd y gweddill o'r lled rhwng y ddwy golofn ochr. Lled mwyaf y bar ochr yw `236px` a lled mwyaf y taflen gynnwys yw `216px`, gyda chyfyngiadau o `34%` a `24%` o led y cynhwysydd yn y drefn honno. Os nad yw lled y pwrtgolyg yn fwy na `1100px`, cuddiwch `.Toc` ar y dde; os nad yw'n fwy na `760px`, gwasgwch i un colofn.
- `.DocGrid.NoSide`: cynllun dwy golofn pan nad oes llywio chwith
- `.DocGrid.NoToc`: Pan nad oes cyfandrefn dde, rhyddhewch y golofn dde i ganiatáu i'r prif ardal destun ddefnyddio'r lled sy'n weddill (yn cefnogi cyfuniadau â `.WideSide` a `.NoSide`)
- Mae `.DocGrid.WideSide` yn codi lled mwyaf y bar ochr i `252px`, sy'n addas ar gyfer cardiau amserlinell. Os nad yw lled y pwrtgolyg yn fwy na `1180px`, cuddiwch y taflen gynnwys; os nad yw'n fwy na `860px`, gwasgwch i un colofn.
- Mae `.Col2` yn defnyddio Flex i wneud i'r ddwy isgolofn `.Col` gael yr un lled. Os nad yw lled y pwrtgolyg yn fwy na `900px`, trefnwch y ddwy golofn yn fertigol.
