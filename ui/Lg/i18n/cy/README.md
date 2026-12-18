# Sylfaen deunydd gwydr hylifol a thocynnau dylunio

Darparir newidynnau unffurf ar gyfer y safle cyfan ar gyfer newidynnau gweledol a dyluniad `:root` CSS, ynghyd â dosbarth arwyneb hanner dryloyw gwydr hylifog `.Lg`, sy'n cefnogi rhagoroli newidynnau gan y gwesteiwr ar gyfer addasu thema a lled tudalen mewn un clic.

## Enghraifft defnydd

```js
const panel = $div('Lg')
```

## Newidynnau a steiliau mewnol

- Newidynnau lliw: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Graddfannau arwyneb a gwead teitl: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, a'r graddfannau defnyddiol a ddiffinnir yn unedig: `--bg-ctl` (wyneb gwydr botwm/detholwr), `--bg-err` (coch rhybudd), `--bg-hint` (llyweddol lliw thema), `--bg-lift`/`--bg-lift-hot` (wyneb codi golau a gludo), `--bg-code` (cefn cod); mae'r cydrannau'n cyfeirio'n uniongyrchol i `var(--bg-*)`, dim mwy o raddfannau gwanwyn eu hunain
- Tŵnau paill a rhythm: `--w-max` (lled mwyaf y cysynnydd cyffredinol, yn ddiofyn `1360px`), `--pad-x` (ddesg `24px` / symudol `16px`), `--sp-sec` (gofod uchaf teitl adran `16px` / symudol `14px`), `--nav-top` (gollyngiad uchaf panel ochr gysgod `68px`, `:root.NavHide` yn newid awtomatig i `16px` yn y sefyllfa gylchuddiedig)
- Dosbarth steil `.Lg`: cefndir gwydr ffrosted hanner tryloyw, ffin denau a golau uchaf mewnol
