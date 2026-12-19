# Sylfaen deunydd gwydr hylifol a thocynnau dylunio

Darparir newidynnau unffurf ar gyfer y safle cyfan ar gyfer newidynnau gweledol a dyluniad `:root` CSS, ynghyd â dosbarth arwyneb hanner dryloyw gwydr hylifog `.Lg`, sy'n cefnogi rhagoroli newidynnau gan y gwesteiwr ar gyfer addasu thema a lled tudalen mewn un clic.

## Pwyntiau Integreiddio

Mynegwch `./ui/Lg/_.js` yn y pwynt mynediad y gronnyn sy'n defnyddio deunydd gwydr. Ychwanegwch y dosbarth `Lg` yn uniongyrchet i'r cynwysydd, neu gyfeiriwch y newidynnau a elennir isod yn stiliau'r gronnyn. Dylai orchwuddiadau'r thema gael eu gosod ar y cynwysydd cyfatebol; nid oes angen cofrestru casglwydd JavaScript.

## Enghraifft defnydd

```js
const panel = $div('Lg')
```

## Eiconau Cyffredin

Defnyddiwch `mask-image` i gyfeirio at `--ico-chevron` (arrow plygiedig), `--ico-check` (grŵch) neu `--ico-clear` (clirio cronnog), gan ddefnyddio `currentColor` i dilyn lliw y testun. Mae'r arrow plygiedig yn wynebu i'r dde ar gyfer. Gosodwch `scale var(--ico-forward-x) 1` ar gyfer symud ymlaen a `scale var(--ico-back-x) 1` ar gyfer symud yn ôl. Mae'r cyfeiriad yn dilyn y mewnolaf `dir="rtl"` neu `dir="ltr"` sydd ar gael.

## Newidynnau a steiliau mewnol

- Newidynnau lliw: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Graddfannau arwyneb a gwead teitl: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, a'r graddfannau defnyddiol a ddiffinnir yn unedig: `--bg-ctl` (wyneb gwydr botwm/detholwr), `--bg-err` (coch rhybudd), `--bg-hint` (llyweddol lliw thema), `--bg-lift`/`--bg-lift-hot` (wyneb codi golau a gludo), `--bg-code` (cefn cod); mae'r cydrannau'n cyfeirio'n uniongyrchol i `var(--bg-*)`, dim mwy o raddfannau gwanwyn eu hunain
- Tŵnau paill a rhythm: `--w-max` (lled mwyaf y cysynnydd cyffredinol, yn ddiofyn `1360px`), `--pad-x` (ddesg `24px` / symudol `16px`), `--sp-sec` (gofod uchaf teitl adran `16px` / symudol `14px`), `--nav-top` (gollyngiad uchaf panel ochr gysgod `68px`, `:root.NavHide` yn newid awtomatig i `16px` yn y sefyllfa gylchuddiedig)
- `.Lg` yn darparu cefndir gwydr llydan hanner-drylwyr, ffin teneud a disgleirdeb uchaf.
- `.LgPanel` yn darparu ffin, cysgod a chyfyngiadau maint gweledol ar gyfer y dolen aragof. `.LgOption` yn defnyddio Flex i gyfartal enw'r dewis a thestun ategol mewn colofnau.
- `.LgEllipsis` yn dangos testun un-lin sy'n gororwch iddos y lled ar gael fel mymryn. Pan fo wedi'i leoli mewn cymuned Flex cysylltiedig, gosodwch `min-width: 0` ar yr eitem rhiant sydd angen cael ei gollwng.
