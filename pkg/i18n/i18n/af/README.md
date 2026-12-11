# @webc.site/i18n

Ligte multitaal-runtimestatusbestuur en laaier op aanvraag.

'n Gedeelde realtyd-toestandbus via `globalThis[Symbol.for('webc:i18n')]`, wat verseker dat verskeie online-geïmporteerde komponente of gemengde laaïnstansies in die huidige blad taalwisselings in realtyd sinkroniseer, en wat via `BroadcastChannel` na ander bladsye met dieselfde oorsprong gesinkroniseer kan word.

## Gebruik

Demonstrasie uit [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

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
    zh: [['Welkom', ['Hallo,', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Konfigureer ondersteunde tale, aanvanklike taal en asinkriete taalpak-laaiers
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
// Na taalwisseling word die teikentalpak outomaties opgehaal en die aktiewe komponent-terugroepe herloop
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Interfasie

### Toestandveranderlikes

- `LANG`: Sleuslees-eksport van die tans geldige taalkode
- `LANG_LI`: Sleuslees-eksport van die volledige lys beskikbare tale in die konfigurasie

### langConf

`langConf(opts)` initialiseer of opdateer die runtime-konfigurasie; aanvaar 'n genamde konfigurasieobjek:

- `lang_li`: Reeks van beskikbare taalkodes
- `lang`：die verpligte aanvanklike taal; indien weggelaat, word `localStorage.L`, `from_lang` en `lang_li[0]` onderskeidelik gelees, met `'zh'` as die vervanging
- `from_lang`: Terugval-brontaalkode
- `lang_map`: Kaarobjek van taalkodes na produksietaalpak-adresse
- `base`: Relatiewe pados voorvoegsel vir produksiepake, verstel na `'/'`
- `dev_base`: Pados voorvoegsel vir komponent-gebaseerde opheffing in ontwikkelaarsmodus, verstel na `'/_i18n/'`
- `prod_load` / `dev_load`: Pasgemaakte asinchrone laaiers, geskik vir aangepaste verspreiding of geheuetoetse

### langSet

`langSet(code)` skakel die tans taal, opdateer plaaslike stoor en sinkroniseer via `BroadcastChannel('webc:lang')` na ander bladsye met dieselfde oorsprong, en kennisgee dan alle intekenaars.

### onLang

`onLang(fn)` registreer 'n globale taalveranderings-terugroep; as `LANG` reeds geïnisialiseer is, word dit onmiddellik een keer uitgevoer, en 'n ontkoppel-funksie word teruggegee.

### $i18n

'n Kompilasietyd-plaashouermerkerfunksie. As dit nie deur [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) herverskryf word nie en tydens runtime direk aangeroep word, word 'n uitsondering gegooi.

### Runtime-interfasie vir kompilsaatprodukte

Die volgende funksies word outomaties deur die kompilasiestekker of onafhanklike komponentpakkieerder gegenereer om te roep:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`: 'n Selfdeurlopende by-aansoek-laai-binding vir onafhanklike eksport en online-URL-komponente; as `langConf` nie eksplisiet aangeroep word nie, word die aanvanklike taal opeenvolgens uit `localStorage.L`, `navigator.language` en `from_lang` opgelos, en die taalpak word gelaa en gekas volgens `new URL(base_rel + lang + '.js', meta_url)`
- `i18nReg(comp_id, apply)`: Produksie-volledige-pak-modus wat komponent-ID koppel; na opheffing van die volledige pak word `apply` met `bundle_li[comp_id]` aangeroep, met 'n versoekevolgnommer om gelyktydige ongeorikte oorskrywing te voorkom
- `i18nDev(comp_key, apply)`: Ontwikkelaarsmodus wat volgens `comp_key` 'n enkel komponent-inskryw ophef en 'n weergawe-opdatering-haak registreer
- `i18nDevDrop(comp_key)`: Ontwikkelaarsmodus wat die komponent se weergavenommer verhoog, die komponent se kas skoonmaak en onmiddellik die huidige inskryw weer ophaal
- `devUrl(comp_key, code)`: Bereken die ontwikkelaarspak-versoek-URL met 'n `?v=`-kasbreek-parameter
- `i18nReset()`: Herstel die runtime-kas, maak die `BroadcastChannel` toe en maak alle intekeninge en konfigurasietoostande skoon, vir eenheids-toets-onderskeiding
