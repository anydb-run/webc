# @webc.site/i18n

Menaxhim i lehtë i gjendjes së kohës së ekzekutimit shumëgjuhësh dhe ngarkues sipas kërkesës.

Përmes `globalThis[Symbol.for('webc:i18n')]` ndahet një bus gjendjeje kohore realë, duke garantuar që ndryshimet e gjuhës të sinkronizohen menjëherë brenda faqes aktuale për shumë komponentë të importuar online ose instance me ngarkim të përzier, dhe të sinkronizohen në faqet e tjera me të njëjtën origjinë përmes `BroadcastChannel`.

## Përdorimi

Shembull vjen nga [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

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
    zh: [['Mirë se erdhe', ['Përshëndetje,', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Konfiguron gjuhët e mbështesura, gjuhën fillimore dhe ngarkuesin asinkron të paketave gjuhësore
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
// Pas ndryshimit të gjuhës, merr automatikisht paketën gjuhësore synimore dhe ekzekton sërish thirrjet e përgjithësuara të komponentëve aktivë
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Interfaca

### Ndryshoret e gjendjes

- `LANG`: Eksport vetëm për lexim i kodit të gjuhës së veprueshme aktuale
- `LANG_LI`: Eksport vetëm për lexim i listës së plotë të gjuhëve të disponueshëm në konfiguracion

### langConf

`langConf(opts)` Nisë ose përditëson konfiguracionin e kohës së ekzekutimit, pranon një objekt konfigurore me emra:

- `lang_li`: Rresht i kodeve të gjuhëve të disponueshëm
- `lang`：gjuha fillestare e caktuar me forcë; nëse mungon, lexohet radhazi `localStorage.L`, `from_lang`, `lang_li[0]` ose kthehet në `'zh'`
- `from_lang`: Kodi i gjuhës burimore e rikthyer
- `lang_map`: Objekt me përputhje nga kodet e gjuhëve te adresat e paketave gjuhësore për prodhim
- `base`: Parafiksi i rrugës relative për paketat e prodhimit, parazgjedhja `'/'`
- `dev_base`: Parafiksi i rrugës për marrjen sipas komponentit në modalitetin e zhvillimit, parazgjedhja `'/_i18n/'`
- `prod_load` / `dev_load`：Ngarkues asinkronë të personalizuar, të përshtatshëm për shpërndarje të personalizuar ose testim në memorie.

### langSet

`langSet(code)` Ndryshon gjuhën aktuale, përditëson ruajtjen lokale dhe sinkronizon në faqet e tjera me të njëjtën origjinë përmes `BroadcastChannel('webc:lang')`, pastaj njofton të gjithë abonuesit.

### onLang

`onLang(fn)` Regjistron thirrje të përgjithshme globale për ndryshimin e gjuhës; nëse `LANG` është nisë, ekzekutohet menjëherë një herë dhe kthen funksionin e çregjistrimit.

### $i18n

Funksion shënkues i vendit bosh në kohën e kompilimit. Nëse thirret drejtpërdrejt në kohën e ekzekutimit pa u rishkruar nga [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile), ngrihet një gabim.

### Interfaca e kohës së ekzekutimit për produktet e kompilimit

Funksionet më poshtë gjenerohen automatikisht për thirrje nga shtesa e kompilimit ose pakuesi i komponentëve të pavarur:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`: Lidhje e ngarkimit sipas kërkesës vetëmbajtese për komponentët e eksportuar të pavarur dhe URL-ve online; nëse `langConf` nuk thirret shprehërisht, gjuha fillimore përputhet me radhë nga `localStorage.L`, `navigator.language` dhe `from_lang`, dhe paketa gjuhësore ngarkohet dhe ruhet në keş sipas `new URL(base_rel + lang + '.js', meta_url)`
- `i18nReg(comp_id, apply)`: Lidhje e ID-së së komponentit në modalitetin e paketës së plotë për prodhim; pas marrjes së paketës së plotë, thërrret `apply` me `bundle_li[comp_id]`, me numër kërkesë për të parandaluar mbulime jo-të renditura nën konkurrencë
- `i18nDev(comp_key, apply)`: Në modalitetin e zhvillimit, merr fjalorët e një komponenti sipas `comp_key` dhe regjistron hark për përditësimin e numrit të versionit
- `i18nDevDrop(comp_key)`: Në modalitetin e zhvillimit, rrit automatikisht numrin e versionit të komponentit, pastron keşin e këtij komponenti dhe tërheq menjëherë sërish fjalorët aktualë
- `devUrl(comp_key, code)`: Llogarit URL-në e kërkesës për paketa zhvillimi me parametër `?v=` për thyerjen e keşit
- `i18nReset()`: Rivendos keşin e kohës së ekzekutimit, mbyll `BroadcastChannel` dhe pastroi gjendjet e abonimeve dhe konfiguracionit, përdoret për izolimin e testimeve njësi
