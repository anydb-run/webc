# @webc.site/i18n

Stiúrthóir éadrom staid ilteangach agus luchtaitheoir de réir riachtanais do ghréasán agus [Lynx](https://lynxjs.org/).

Comhroinntear bus staid fíor-ama trí `globalThis[Symbol.for('webc:i18n')]`, rud a chinntíonn go n-athraíonn ilpháirteanna a allmhairítear ar líne nó samhlacha a luchtaítear ar bhealach measctha an teanga go fíor-ama sa leathanach reatha, agus go sioncronaítear é trí `BroadcastChannel` le leatháin eile den bhunfhoinse.

## Úsáid

Is éard atá sa léargas ó [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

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
    zh: [['Fáilte chugainn', ['Dia duit, ', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Socraigh na teangacha atá ar fáil, an teanga tosaigh agus luchtaitheoir asiontaic na bpacáistí teanga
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
// Tar éis an teanga a athrú, íoslódáil go huathoibríoch an pacáiste teanga sprioc agus reáchtáil arís na fónaimh chuireadh aistrithe na bpáirteanna gníomhachtaithe
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Comhéadan

### Athróga staid

- `LANG`: eisítear go léite-amháin cód na teanga atá i bhfeidhm faoi láthair
- `LANG_LI`: eisítear go léite-amháin liosta iomlán na dteangacha atá ar fáil sa chumraíocht

### langConf

`langConf(opts)`: tionscnaíonn nó nuashonraíonn sé cumraíocht an riththráth; glacann sé le hionad cumraíochta ainmnithe:

- `lang_li`: array de chódanna teanga atá ar fáil
- `lang`: an teanga tosaigh a shonraítear go docht; mura n-sonraítear í, léitear `localStorage.L`, `lang_li[0]` nó, mar rogha dheireanach, `'zh'`
- `from_lang`: cód na teanga mar fhoinse cúltaca
- `lang_map`: ionad a mhapálann cód teanga go seoladh pacáiste teanga táirge
- `base`: réimír an phasáiste coibhneasaigh do phacáistí táirge, `'/` mar réamhshocrú
- `dev_base`：i gcruth forbartha, tarraingtear réamhfhocail shlabhraí na gcosán de réir comhpháirte; is é `'/_i18n/'` an luach réamhshocraithe
- `prod_load` / `dev_load`: luchtaitheoirí asiontaic saincheaptha, oiriúnach do bhrúchtadh idir snáithíní nó do thástáil chuimhne

### langSet

`langSet(code)`: athraíonn sé an teanga reatha, nuashonraíonn sé an stóráil áitiúil agus sioncronaíonn sé le leatháin eile den bhunfhoinse trí `BroadcastChannel('webc:lang')`, ansin cuireann sé fios ar gach síntiúsóir.

### onLang

`onLang(fn)`: cláraíonn sé fónamh cúltaca domhanda don athrú teanga; má tá `LANG` tionscanta cheana, ritear é uair amháin láithreach agus aisíocann sé fónamh dícheangail.

### $i18n

Fónamh comhartha áite compaillte. Má thugtar glaoch air go díreach ag an am riththráth gan é a athrú le [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile), cuirtear eisceacht chun cinn.

### Comhéadan riththráth táirge compaillte

Gintear na fónaimh seo a leanas go huathoibríoch ag an bplagán compaillte nó ag pacálaí páirteanna neamhspleácha:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`：ceangal luchtaithe de réir riachtanais atá neamhspleách agus iomlán do pháirteanna a eisítear ar leithligh agus do pháirteanna URL ar líne; mura nglactar glaoch soiléir ar `langConf`, meaitseáiltear an teanga tosaigh de réir `localStorage.L`, `navigator.language` agus `from_lang` faoi seach, agus íoslódáiltear agus stóráiltear an pacáiste teanga mar `new URL(base_rel + lang + '.js', meta_url)`
- `i18nReg(comp_id, apply)`：ceanglaíonn sé ID páirtáin i mód pacáiste iomlán táirge; tar éis an pacáiste iomlán a íoslódáil, reáchtálann sé `apply` le `bundle_li[comp_id]`, agus úsáideann sé uimhir ordaithe chun cur i bhfeidhm comhuaineach as ord a chosc
- `i18nDev(comp_key, apply)`：i mód forbartha, íoslódálann sé téarmaí an pháirtáin aonair de réir `comp_key` agus cláraíonn sé fíochán nuashonraithe don leagan
- `i18nDevDrop(comp_key)`：i mód forbartha, méadaíonn sé uimhir leagain an pháirtáin, glanann sé caché an pháirtáin sin agus íoslódálann sé an téarma reatha arís láithreach
- `devUrl(comp_key, code)`：ríomhann sé URL iarratais an phacáiste forbartha le paraiméadar `?v=` chun an caché a bhriseadh
- `i18nApply(code, bundle_li)`：tar éis don phríomhshnáithín Lynx sonraí a sheoladh ón gcúlra a fháil, cuirtear isteach iad sa caché táirge agus cuirtear an teanga i bhfeidhm
- `i18nReset()`: aisíocann sé caché an riththráth, múchann sé `BroadcastChannel` agus glanann sé na síntiúis agus an staid chumraíochta, d’úsáid in isolation le haghaidh tástálacha aonaid

### tplBind

Allmhairigh ó `@webc.site/i18n/tpl.js`:

- `tplBind(entry_li)`：ceanglaíonn sé array dlúth Lynx (uimhreacha gnáth a léiríonn suíomhanna iontrála paraiméadar bunaidh, agus array aon-eilimint `[idx]` a léiríonn iontráil HTML aistrithe) mar shreang in-ghlaoite nó mar fónamh clúdaithe.
