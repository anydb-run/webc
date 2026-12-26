# Clàr-àire gnìomh sùbail

Cleachd aon bhotan triantanach gus gnìomhan a leudachadh. Tharraisear am clàr-àire air a' chòmhdach as àirde aig a' bhrausair, faodar a chur taobh a-staigh puip no liosta-sgèile. Cuiridh e fhèin gu fèin-ghluasadach nuair a bhrùthas taobh a-muigh a' chlàr-àire no air a' liosta-sgèil.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Gnìomhan eile', ['Ath-ainmich', 'Cruthaich còip'])
```

- Tha `DropMenu` freagarrach airson gnìomhan teacsa. Airson aon nì, tha an ìomhaig agus an teacsa air an ceangal. Airson clàran-àire iomchuid nì, tha an loidhne as fhaide a' dearbhadh a' mhùchaidh, le teacsa cothromachailt air an taobh chlè.
- Is e `[gluais-fana, ainm clas stìle ìomhaig?]` a th' anns gach nì clàr-àire. Nuair a churaidh tu clas, faodar `.clas > .Ico` a chleachdadh gus an ìomhaig a shuidheachadh.
- Is e ainm clas stìle a' bhutan-tòimhidh a th' anns an treas paramadair. Bidh `DropMenu` a' cleachdadh `BtnIco` le deàbh.
- Gairm `init(ainm a' chlàr-àire, liosta teacsa nan nì clàr-àire)` anns a' ghluais-fana `$i18n` gus cànan atharrachadh. Tha an t-ainm ro-inntrigidh aig a' bhutan agus aig a' chlàr-àire co-roinneil, chan eil pìobaire a' sealltainn nuair a bhios thu a' cur thuas air.
- Brùth na h-iuchraichean-taobh a-nuair/a-nìos gus am clàr-àire fhosgladh no an fòcas a ghluasad, brùth Return gus a ruith, brùth Esc gus a chur a-steach agus tilleadh dhan bhotan-tòimh.
- Gairm `unmount()` gus a' chò-phàirt agus nan luchd-clàimh a thoirt air falbh.

## Puingean ceangail

Dìrich a' ghluais-fana briogaidh airson gach nì an toiseach, an uair sin cleachd `init(trigger, label_li)` gus ainmean a' bhutan agus nan nì clàr-àire a shuidheachadh san òrdugh aon. Nuair a dh'atharraicheas tu cànan a-mhàin, ath-shuidhich na labelan a-mhàin. Gairm `unmount()` nuair a bhuidhneachas tu.

## Paramadairean is sgaoileadh

- Tha `DropMenu(dom, item_li, cls = 'BtnIco')` air a sgaoileadh le deàbh, a' tilleadh `[init, unmount]`. Is e `[pick, iconClass?]` a th' anns gach nì, agus is e ainm clas stìle a' bhutan-tòimhidh a th' ann `cls`.
- Tha `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)` air a sgaoileadh le ainm, a' tilleadh `[init, buttons, unmount]`. Tha `panel_cls` a' cur ris an ainm clas a' phannail, tha `fit(menu, width, height)` a' cur an rèiteachadh siubhaidh a' phlanaig a-steach, tha `nextRow(buttons, index, delta)` a' làimhseachadh gluasad nan iuchraichean-taobh ann an grèid iomchuid loidhnichean.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)`  gabhaidh e nod eileamaid-mhenu a chaidh a chruthachadh mar-thà agus tilleadh `[init, unmount]`. Às dèidh taghadh, dùinidh e am menu an toiseach, an uair sin gairm `onPick(index)`, agus cumaidh e air an t-slighe tùsail aig a’ cheangal. Faodar [LinkMenu](https://webc.site/zh/ui/LinkMenu) a chleachdadh gu dìreach airson mheanan ceanglaichean a-muigh.

Cleachdar [DropGrid](https://webc.site/zh/ui/DropGrid) airson panalan ìomhaig, [DropBar](https://webc.site/zh/ui/DropBar) airson buidhnean a' chur a-steach fèin-ghhluasadach, agus [DropChoice](https://webc.site/zh/ui/DropChoice) nuair a tha an nì làithleach ri chomharrachadh.
