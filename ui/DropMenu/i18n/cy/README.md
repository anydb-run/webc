# Dewislen gweithrediadau ymhlitho

Defnyddiwch y botwm triongl i ehangu'r weithrediadau. Mae'r ddewislen yn ymddangos ar lefel uchaf y porwr, ac mae'n gallu cael ei rhoi mewn ffenestr bop neu restr rholio. Pan glicir y tu allan i'r ddewislen neu ar y restr rholio, mae'n cau'n awtomatig.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Mwy o weithrediadau', ['Ailenwi', 'Creu copi'])
```

- Mae `DropMenu` yn addas ar gyfer gweithrediadau testun. Mae eicon a testun eitem sengl yn canoli gyda'i gilydd. Ar gyfer dewislen aml-eitem, pennir y lled yn ôl y rhes hiraf, a chyfatebir y testun i'r chwith.
- Mae pob eitem ddewislen yn `[callback, enw dosbarth arddull eicon?]`. Pan drosglwyddir enw dosbarth, gellir defnyddio `.dosbarth > .Ico` i osod yr eicon.
- Y trydydd paramedr yw enw dosbarth arddull y botwm sbarduno. Fel arfer, mae `DropMenu` yn defnyddio `BtnIco`.
- Yn y callback `$i18n`, galwch `init(enw'r ddewislen, rhestr testunau eitemau'r ddewislen)` i newid yr iaith. Mae'r botwm a'r ddewislen yn rhannu'r un enw hygyrchedd, ac ni ddangosir y bwgan pan fo'r llwyren drosodd.
- Defnyddiwch y bysellau cyfeiriadol i fyny ac i lawr i agor y ddewislen neu symud y ffocws; pwyswch Enter i weithredu, a phwyswch Esc i gau a dychwelyd i'r botwm sbarduno.
- Galwch `unmount()` i dynnu'r gydran a'r gwrandewyr.

## Pwyntiau integreiddio

Yn gyntaf, darparwch y callback clic ar gyfer pob eitem, yna defnyddiwch `init(trigger, label_li)` i osod enwau'r botwm a'r eitemau ddewislen yn yr un drefn. Pan fyddwch yn newid yr iaith yn unig, dim ond ailosod y labelau. Wrth ddadgosod, galwch `unmount()`.

## Paramedrau ac allforiadau

- Mae'r allforiad rhagosodol yn `DropMenu(dom, item_li, cls = 'BtnIco')`, gan ddychwelyd `[init, unmount]`. Mae pob eitem yn `[pick, iconClass?]`, ac mae `cls` yn enw dosbarth arddull y botwm sbarduno.
- Mae'r allforiad enwedig yn `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)`, gan ddychwelyd `[init, buttons, unmount]`. Ychwanegir `panel_cls` at enwau dosbarth y panel, mae `fit(menu, width, height)` yn addasu dyluniad y haen arnofiol, ac mae `nextRow(buttons, index, delta)` yn trin symud y bysellau cyfeiriadol mewn grid amlres.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` yn derbyn nodyn eitem ddewislen sydd eisoes wedi'i greu, ac yn dychwelyd `[init, unmount]`. Ar ôl dewis, caiff y ddewislen ei chuddio yn gyntaf, yna caiff `onPick(index)` ei galw, gan gadw trosglwyddiad gwreiddiol y ddolen. Gall dewislen dolenni allanol ddefnyddio [LinkMenu](https://webc.site/zh/ui/LinkMenu) yn uniongyrchol.

Defnyddir [DropGrid](https://webc.site/zh/ui/DropGrid) ar gyfer y panel eiconau, defnyddir [DropBar](https://webc.site/zh/ui/DropBar) ar gyfer storio botymau'n awtomatig, a defnyddir [DropChoice](https://webc.site/zh/ui/DropChoice) pan fo angen nodi'r eitem bresennol.
