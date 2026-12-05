# @webc.site/i18n

Rheolwr cyflwr aml-iaith ysgafn ar gyfer y We a [Lynx](https://lynxjs.org/), ynghyd â llwythwr ar alw.

Mae'n rhannu bws cyflwr amser real drwy `globalThis[Symbol.for('webc:i18n')]`, gan sicrhau bod sawl cydran a fewnforiwyd ar-lein neu sawl enghraifft lwytho gymysg yn cysoni newidiadau iaith ar unwaith yn y tab cyfredol, a gellir eu cysoni â thabiau eraill o'r un tarddiad drwy `BroadcastChannel`.

## Defnyddio

Mae'r demo yn dod o [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

```js
import {
  LANG,
  i18nReg,
  i18nReset,
  langConf,
  langSet,
  onLang
} from '@webc.site/i18n'

const PACKS = {
    zh: [['Croeso i chi ddefnyddio', ['Helo, ', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Ffurfweddu'r ieithoedd a gefnogir, yr iaith gychwynnol, a'r llwythwr pecynnau iaith anghydamserol
langConf({
  lang_li: ['zh', 'en'],
  lang: 'zh',
  prod_load: async (code) => PACKS[code]
})

const unWatch = onLang((code) => console.log('lang:', code)),
  unComp = i18nReg(0, ([title, greet]) => {
    console.log(LANG, '->', title, '|', greet('WebC'))
  })

await tick()
// Ar ôl newid iaith, mae'n ymofyn y pecyn iaith targed yn awtomatig ac yn ailredeg galwadau yn ôl y cydrannau actif
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Rhyngwyneb

### Newidynnau cyflwr

- `LANG`: allforion darllen-yn-unig o god yr iaith gyfredol sydd mewn grym
- `LANG_LI`: allforion darllen-yn-unig o restr yr holl ieithoedd sydd ar gael yn y ffurfwedd

### langConf

`langConf(opts)` yn cychwyn neu'n diweddaru'r ffurfweddiad amser rhedeg, ac yn derbyn gwrthrych ffurfweddu â enwau:

- `lang_li`: arae o godau ieithoedd sydd ar gael
- `lang`: yr iaith gychwynnol a bennir yn orfodol; os caiff ei hepgor, darllenir `localStorage.L`, yna `lang_li[0]`, neu cwympir yn ôl i `'zh'` yn y drefn honno
- `from_lang`: cod yr iaith ffynhonnell ar gyfer cwympo'n ôl
- `lang_map`: gwrthrych mapio o godau iaith i gyfeiriadau pecynnau iaith cynhyrchu
- `base`: rhagddodiad llwybr cymharol ar gyfer pecynnau cynhyrchu, diofyn `'/'`
- `dev_base`: rhagddodiad llwybr ar gyfer ymofyn fesul cydran yn y modd datblygu, diofyn `'/_i18n/'`
- `prod_load` / `dev_load`: llwythwyr anghydamserol cyfaddas, sy'n addas ar gyfer pontio ar draws edefynnau neu brofion yn y cof

### langSet

`langSet(code)` yn newid yr iaith gyfredol, yn diweddaru'r storfa leol ac yn cysoni â thabiau eraill o'r un tarddiad drwy `BroadcastChannel('webc:lang')`, ac yna'n hysbysu'r holl danysgrifwyr.

### onLang

`onLang(fn)` yn cofrestru galwad yn ôl ar gyfer newid iaith byd-eang; os yw `LANG` eisoes wedi'i gychwyn, bydd yn cael ei redeg unwaith ar unwaith, ac mae'n dychwelyd ffwythiant dadrwymo.

### $i18n

Ffwythiant marcio lle-dalfan adeg cyfieithu. Os caiff ei alw'n uniongyrchol ar amser rhedeg heb gael ei drawsnewid gan [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile), bydd yn taflu eithriad.

### Rhyngwyneb amser rhedeg allbwn wedi'i gyfieithu

Mae'r ffwythiannau canlynol yn cael eu galw'n awtomatig gan ategyn cyfieithu neu becynnwr cydrannau annibynnol:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`: rhwymiad llwytho ar alw hunangynhwysol ar gyfer allforion annibynnol a chydrannau URL ar-lein; pan nad yw `langConf` yn cael ei alw'n benodol, mae'n paru'r iaith gychwynnol o `localStorage.L`, `navigator.language` a `from_lang` yn y drefn honno, ac yn llwytho ac yn storio'r pecyn iaith yn y cache yn ôl `new URL(base_rel + lang + '.js', meta_url)`
- `i18nReg(comp_id, apply)`: yn y modd pecyn cyfan cynhyrchu, mae'n rhwymo ID cydran, yn ymofyn y pecyn cyfan ac yna'n galw `apply` gyda `bundle_li[comp_id]`, gyda rhif dilyniant cais i atal gorysgrifennu allan o drefn oherwydd cydamseredd
- `i18nDev(comp_key, apply)`: yn y modd datblygu, mae'n ymofyn cofnodion un gydran yn ôl `comp_key`, ac yn cofrestru bachyn adnewyddu rhif fersiwn
- `i18nDevDrop(comp_key)`: yn y modd datblygu, mae'n cynyddu rhif fersiwn y gydran, yn clirio cache y gydran honno, ac yn ailymofyn y cofnodion cyfredol ar unwaith
- `devUrl(comp_key, code)`: yn cyfrifo URL cais y pecyn datblygu gyda pharamedr torri cache `?v=`
- `i18nApply(code, bundle_li)`: yn cael ei ddefnyddio gan brif edefyn Lynx i fewnosod data a ddaeth o'r cefndir i'r cache cynhyrchu a chymhwyso'r iaith
- `i18nReset()`: yn ailosod y cache amser rhedeg, yn cau `BroadcastChannel`, ac yn clirio cyflwr tanysgrifiadau a ffurfweddiad, ar gyfer defnydd ynysu mewn profion uned

### tplBind

Mewnforio o `@webc.site/i18n/tpl.js`:

- `tplBind(entry_li)`: yn rhwymo arae o ffracmentau cryno Lynx (mae cyfanrif cyffredin yn cynrychioli mynegai interpolu paramedr crai, ac mae arae un elfen `[idx]` yn cynrychioli interpolu wedi'i ddianc ar gyfer HTML) yn llinyn galwadwy neu'n ffwythiant caeedig.
