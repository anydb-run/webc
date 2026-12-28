# Beochan lódála CSS glan

Is é `Load` a thabhairt isteach ar leithligh a bheith leor chun beochan luchtaithe ciorclach a thaispeáint. Má tá `Lg` tugtha isteach cheana sa leathanach, leanfaidh a scéim dathanna agus a chúlra gloine; is féidir dath an chiorcail a shocrú freisin le `--c-load`. Oiriúnaíonn an chomhpháirt go huathoibríoch do shocruithe córais a laghdaíonn éifeachtaí dinimiciúla, agus ní heaspórtáiltear í agus gan JS ar siúl.

## Príomhphointí comhtháthaithe

Cuir an nós `Load` sa limistéar atá ag fanacht; nuair a thosaíonn an t-iarratas, socraigh `aria-busy` ar an gcoimeádán, agus nuair a chríochnaíonn sé, bain an t-ionsaitheoir agus athchuir an staid sin. Bain úsáid as `Load Sm` laistigh de chnaipe, agus socraigh `disabled` dúchasach ag an am céanna; rialóidh an t-úsáideoir cathain a athchuirtear.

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
- Taispeánann `.LoadBox` an bheochan luchtaithe i lár an limistéir ábhair; is é `120px` a airde íosta réamhshocraithe.
- Taispeánann `.LoadBox.LoadFloat` an bheochan luchtaithe i lár an fhuinneoga; tá sé oiriúnach don chéim sula ndearnaíodh cód an tseolta a íoslódáil go hiomlán agus sula bhfuil coimeádán seolta ann sa leathanach. Ní ghabhann sé cliceálacha.
