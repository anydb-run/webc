# @webc.site/i18n

Léttvæg stjórnun á ástandi fjöltyngdar umhverfis fyrir vef og [Lynx](https://lynxjs.org/) ásamt innleiðara sem hleður aðeins þegar þörf krefur.

Með því að deila rauntímaástandssíma um `globalThis[Symbol.for('webc:i18n')]` er tryggt að ýmsir innleiddir íhlutir eða blönduð innleiðingaraðstæður í vafrahlífinni samstilli tungumálaskipti í rauntíma, og einnig má samstilla þau við aðrar vafrahlífar af sömu upprunamerki með `BroadcastChannel`.

## Notaðu

Sýnishorn úr [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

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
    [['Velkomin', ['Halló, ', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Stillingar fyrir tungumálastuðning, upphafstungumál og ósamhliða tungumálapakkahleðslu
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
// Eftir að skipt er um tungumál er marktungumálsbúningurinn sóttur sjálfkrafa og afturkallana virkjuðu íhlutanna keyrt á ný
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Viðmót

### Stöðubreytur

- `LANG`：Aðeins lesanlegt, vísar út gildi núgildandi tungumálakóða
- `LANG_LI`: Aðeins lesandi útflutningur á lista yfir allar tiltækar tungumál í stillingunum

### langConf

`langConf(opts)` stillir eða uppfærir keyrslustillingar og tekur við nafngreindu stillingarfleti:

- `lang_li`：fylki með gildum tungumálakóða
- `lang`：Fyrirfram ákveðið upphafsmál; ef það er sleppt er lesið í röð úr `localStorage.L`, `lang_li[0]` eða síðan farið aftur til `'zh'`
- `from_lang`：Til baka til kóðs frumtungunnar
- `lang_map`：Vörpun frá tungumálakóðum yfir á slóðir að framleiðslutungumálapökkum
- `base`：Forskeyti af hlutfallslegri slóð framleiðslupakkans, sjálfgefið gildi er `'/'`
- `dev_base`：Forskeyti af slóð til að sækja einingar í þróunarstillingu, sjálfgefið gildi er `'/_i18n/'`
- `prod_load` / `dev_load`：Sérsniðnir ósamstilltir hleðslustjórar, hentugir fyrir milligöngu milli þráða eða minnisprófanir

### langSet

`langSet(code)` skiptir um núverandi tungumál, uppfærir staðbundna geymslu og samstillir breytinguna við önnur flipa á sama upprunastað með `BroadcastChannel('webc:lang')`, og tilkynnir síðan öllum áskrifendum.

### onLang

`onLang(fn)` skráir almennt afturkall fyrir breytingar á tungumáli; ef `LANG` hefur þegar verið upphafst er fallið keyrt samstundis einu sinni og fall til að fjarlægja skráninguna er skilað.

### $i18n

Föll fyrir staðgengilsmörk á þýðingartíma. Ef beitt er beint á keyrslutíma án þess að hafa verið endurskrifað með [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) verður undantekning kastað.

### Keyrslusviðmót þýddra afurða

Eftirfarandi föll eru sjálfkrafa kölluð af þýðingarviðbótum eða sjálfstæðum pakkaþjöllum:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`：Sjálfstætt bindi fyrir sjálfstæða útflutning og net-URL-þætti sem hleður efninu aðeins þegar þess er krafist; ef `langConf` er ekki beinlínis kallað, er upphaflegt tungumál leitað í röð í `localStorage.L`, `navigator.language` og `from_lang`, og tungumálapakkanum er síðan hlaðið og geymdur með `new URL(base_rel + lang + '.js', meta_url)`
- `i18nReg(comp_id, apply)`：Býlir saman ID í heildarpakka fyrir framleiðslu, og eftir að heildarpakkinn hefur verið sóttur er `apply` kallað með `bundle_li[comp_id]`, ásamt beiðnirunum til að koma í veg fyrir óreglulega yfirskrift vegna samhliða keyrslu.
- `i18nDev(comp_key, apply)`：Í þróunarstillingu sótt er einni íhlutatorgu eftir `comp_key` og skráður uppfærslutengill útgáfunúmera
- `i18nDevDrop(comp_key)`：Í þróunarstillingu eykur útgáfunúmer íhlutarins um eitt, eyðir skilaminni íhlutarins og hleður núverandi innskipti aftur tafarlaust inn
- `devUrl(comp_key, code)`：Reikna út beiðslu-URL fyrir þróunarpakka með `?v=` geymsluhófsbrotstákni
- `i18nApply(code, bundle_li)`：Eftir að aðalþráður Lynx tekur við gögnum frá bakgrunni, setur hann þau inn í framleiðslubuffur og beitir tungumálinu
- `i18nReset()`：Endurskilur drifskil, loka `BroadcastChannel` og hreinsar áskriftir og stillingarstöðu, ætlað til einangrunar í einingaprófum

### tplBind

Úr `@webc.site/i18n/tpl.js` er innflutt:

- `tplBind(entry_li)`：Bindar Lynx-tættum brotafylki (venjuleg heiltölur tákna vísanir á upprunalegum stöðum fyrir innflettingu stika, en einn stakur fylkistakkur `[idx]` táknar innflettingu með HTML-tilvísun) í kallaanlegan streng eða lokafall.
