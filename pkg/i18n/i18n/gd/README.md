# @webc.site/i18n

Stiùireadh staid aotrom ioma-chànanach thar Web agus [Lynx](https://lynxjs.org/), còmhla ri luchdaiche air iarrtas.

Le `globalThis[Symbol.for('webc:i18n')]`, co-roinnear bus staid fìor-ùine gus dèanamh cinnteach gun co-òrdanaich grunn cho-phàirtean a chaidh a thoirt a-steach air-loidhne no grunn shuidheachaidhean luchdaichte measgaichte atharrachaidhean cànan anns an taba làithreach, agus gun tèid iad a cho-òrdanachadh tro `BroadcastChannel` gu tabaichean eile den aon thùs.

## Cleachdadh

Tha an taisbeanadh bho [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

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
    zh: [['Fàilte air', ['Halò,', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Suidhich na cànanan a tha ri fhaighinn, an cànan tùsail agus luchdaiche cianalain airson phasganan cànan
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
// Às dèidh cànan atharrachadh, thèid am pasgan cànan iarrta a tharraing gu fèin-obrachail agus thèid cùl-taic nam co-phàirtean a chaidh a ghnìomhachadh a ruith a-rithist
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Eadar-aghaidhean

### Caochladairean staid

- `LANG`: dì-mhothaichte leughaidh a tha a’ toirt seachad còd a’ chànan a tha an sàs an-dràsta
- `LANG_LI`: dì-mhothaichte leughaidh a tha a’ toirt seachad liosta nan cànanan uile a tha ri fhaighinn sa chumadh

### langConf

`langConf(opts)` a’ tòiseachadh no a’ ùrachadh cumadh an ruitheim; gabhaidh e ri oibseact chumhachail ainmichte:

- `lang_li`: array de chòdan cànan a tha ri fhaighinn
- `lang`: cànan tùsail air a shònrachadh gu làidir; mura tèid a thoirt seachad, thèid `localStorage.L`, `lang_li[0]` no, mar roghainn mu dheireadh, `'zh'` a leughadh san òrdugh
- `from_lang`: còd a’ chànan tùsail airson tilleadh
- `lang_map`: oibseact mhapaidh a tha a’ ceangal còdan cànan ri seòlaidhean phasganan cànan cinneasachaidh
- `base`: ro-làmh slighe coimeasach do phasganan cinneasachaidh, gu h-àbhaisteach `'/'`
- `dev_base`: ro-làmh slighe airson pasganan a tharraing a rèir co-phàirt ann an staid leasachaidh, gu h-àbhaisteach `'/_i18n/'`
- `prod_load` / `dev_load`: luchdaichean cianalain gnàthaichte, freagarrach airson drochaidhean thar-ghnìomhaiche no deuchainnean cuimhne

### langSet

`langSet(code)` ag atharrachadh a’ chànan làithreach, ag ùrachadh an stòrais ionadail agus a’ co-òrdanachadh tro `BroadcastChannel('webc:lang')` gu tabaichean eile den aon thùs, agus an uair sin a’ cur fios gu gach neach-leantainn.

### onLang

`onLang(fn)` a’ clàradh cùl-taic chruinneil airson atharrachaidhean cànan; ma tha `LANG` air a thoirt gu buil mar-thà, thèid a ruith sa bhad, agus thèid gnìomh dì-cheangail a thoirt air ais.

### $i18n

`i18n` Gnìomh comharrachaidh àite airson ùine-cho-dhèanamh. Ma thèid a ghairm gu dìreach aig ùine-ruith gun atharrachadh le [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile), thèid exception a thilgeil.

### Eadar-aghaidhean ruitheim airson toraidhean co-dhèanta

Thèid na gnìomhan a leanas a ghineadh agus a ghairm gu fèin-obrachail le pìos-bhathar co-dhèanta no le pacaidiche co-phàirtean neo-eisimeileach:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`：ceangal luchdaichte air iarrtas, fèin-riarachail airson pacaidhean dì-mhothaichte agus co-phàirtean URL air-loidhne; mura tèid `langConf` a ghairm gu soilleir, thèid cànan tùsail a mhealtainn san òrdugh bho `localStorage.L`, `navigator.language` agus `from_lang`, agus thèid am pasgan cànan a luchdadh agus a chumail ann an tasgadh a rèir `new URL(base_rel + lang + '.js', meta_url)`
- `i18nReg(comp_id, apply)`：ceangal ID co-phàirt ann am modh pacaid iomlan cinneasachaidh; às dèidh am pacaid iomlan a tharraing, thèid `apply` a ghairm le `bundle_li[comp_id]`, còmhla ri àireamh-ìre iarrtais gus còmhdachadh mì-òrduichte aig an aon àm a chasg
- `i18nDev(comp_key, apply)`：ann am modh leasachaidh, tharraing earrannan aon cho-phàirt a rèir `comp_key` agus clàraich crèic gus an ùrachadh dreach
- `i18nDevDrop(comp_key)`：ann am modh leasachaidh, àrdaich àireamh dreach a’ cho-phàirt, glan tasgadh a’ cho-phàirt sin agus tharraing an t-earrann làithreach a-rithist sa bhad
- `devUrl(comp_key, code)`：àireamhachadh URL iarrtais airson pacaid leasachaidh le paramadair `?v=` gus tasgadh a bhriseadh
- `i18nApply(code, bundle_li)`：às dèidh don phrìomh ghnìomhaiche Lynx dàta a ghabhail bhon chùl-raon, cuiridh e a-steach e don tasgadh cinneasachaidh agus cuiridh e an cànan an sàs
- `i18nReset()`：ath-shuidhich tasgadh an ruitheim, dùin `BroadcastChannel` agus glan na leantainnean agus an staid chumhachaidh, airson sgaradh ann an deuchainnean aonad

### tplBind

Àrdachadh bho `@webc.site/i18n/tpl.js`:

- `tplBind(entry_li)`：ceangail array dùmhlachd phàirtean Lynx (far a bheil àireamhan àbhaisteach a’ riochdachadh suimean prìomh-phàirtean tùsail, agus array aon-eileamaideach `[idx]` a’ riochdachadh suimean HTML-eadar-theangachaidh) gu gnìomh charachtairean no gnìomh dùinte a ghabhas ghairm.
