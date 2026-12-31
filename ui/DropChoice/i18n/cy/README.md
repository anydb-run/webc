# Dewislen islaw un-dewis â saeth

Rhedwch `webc add DropChoice`. Addas ar gyfer newid rhwng modd wrth ymyl teitl sefydlog. Defnyddir testun glas a saeth SVG ar y chwith ar gyfer y ddewis cyfredol, ac pan agorir y dewislen eto, mae'r ffocws yn mynd i'r ddewis cyfredol.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Mewngofnodi ffôn', ['Mewngofnodi cyfrinair', 'Mewngofnodi SMS'], 0)
```

- Mae `DropChoice(dom, pick_li, cls?)` yn derbyn ymatebion dewisiadau yn y drefn, a stïl diofyn y botwm pan gaiff ei sbarduno yw `BtnIco`.
- Mae `init(title, label_li, index?)` yn gosod enw'r darllenydd sgrin, testun y dewisiadau a mynegai dewis sy'n dechrau o sero. Yn ddiofyn y tro cyntaf, dewisir y dewis cyntaf. Pan newir iaith, gellir cadw'r dewis drwy hepgor y mynegai.
- Ar ôl dewis, caiff y dewislen ei chau ac fe'i galwir yr ymateb cyfatebol. Defnyddir allweddi i fyny ac i lawr i symud y ffocws, a Esc i ganslo. Mae `unmount()` yn tynnu'r botwm, y panel a'r gwrando.
- Ar gyfer gweithrediadau unwaith, defnyddiwch [DropMenu](https://webc.site/zh/ui/DropMenu); ar gyfer grid eiconau, defnyddiwch [DropGrid](https://webc.site/zh/ui/DropGrid).
