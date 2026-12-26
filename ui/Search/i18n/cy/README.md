# Cydrann chwilio panel gorchmynion cyffredinol

Botwm chwilio crwn â gwydr wedi'i rewino yn cydweithio â phanel hidlo ymddangosiadol, yn cefnogi bysellau byr `/` a `Cmd+K`, yn diweddaru ffynhonnell data chwilio'n awtomatig heb adnewyddu pan newidir iaith, yn galluogi dewis â bysellau i fyny ac i lawr, ac yn addasu cynllun i fysellfwrdd meddal ar ddyfeisiau symudol.

## Pwyntiau allweddol cysylltu

Agorwch y panel i allu mewnbwn. Mae'r gydran yn llwytho'r modwl rhestr chwilio a'r data ar yr un pryd; pan fydd yn aros, dangosir `Load`, ac gellir ailgeisio os methu. Pan ddewisir canlyniad, derbynir y cofnod cyflawn gan `onPick(item)`; y cais sy'n penderfynu sut i lywio. Os mai dim ond unwaith y dymunwch agor y panel, galwch `searchOpen` a chadwch y ffwythiant cau a ddychwelir.

## Enghraifft defnydd

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Os yw'r data'n dod o frwdfeydd y gydran, gellir ei gychwyn yn uniongyrchol o fewn y galwad ôl y brwdfeydd. Pan fydd yr iaith yn newid, galwch `init` eto; bydd y panel sydd eisoes ar agor yn diweddaru ei ganlyniadau â'r rhestr newydd, gan gadw'r geiriau chwilio.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Pan fyddwch yn cau'r dudalen, galwch `un_i18n()` yn gyntaf i ddiddymu'r tanysgrifiadau allanol, yna galwch `unmount()` i gau'r panel a rhyddhau'r bysellau byr.

## Paramedrau ac allforion

- Galwch `Search(dom, pop_dom, onPick?)` i fynegi'r botwm chwilio a'r bysellau byr; dychwelir `[init, unmount]`. Defnyddiwch `init(sourceGet)` i osod neu newid y ffwythiant llwytho.
- Arfarniad enwedig `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`：mae'n agor y panel chwilio yn syth ac yn dychwelyd y ffwythiant cau.
- Mae `sourceGet(lang, signal)` yn derbyn cod iaith a signal canslo opsiynol, ac yn dychwelyd trefn o gofnodion neu Promise a ddatrysir i'r trefn honno. Mae pob cofnod yn `[name, brief, href?]`, sef yr enw, y crynodeb a'r ddolen opsiynol. Os nad oes canlyniadau, dychwelir `[]`. Pan fydd yr iaith yn newid, pan fydd y ffynhonnell ddata yn cael ei newid, neu pan fydd y panel yn cael ei gau, canslir yr hen signal; ni fydd canlyniadau sy'n cyrraedd yn hwyr yn gorlifo'r rhestr newydd.
- Mae `onPick(item)` yn derbyn y cofnod cyflawn a ddewiswyd, heb angen gwerth dychwelyd. Ar ôl i'r gydran ei alw, cau'r panel ar unwaith.
