# @webc.site/i18n

Web eta [Lynx](https://lynxjs.org/) arteko arina hizkuntza anitzeko runtime egoera-administrazioa eta beharreko kargatzailea.

`globalThis[Symbol.for('webc:i18n')]` bidez denbora errealeko egoera-busa partekatuz, online inportatutako hainbat osagai edo nahasketa kargaketa instantzien uneko fitxan hizkuntza-aldaketa denbora errealean sinkronizatzea bermatzen du, eta `BroadcastChannel` bidez jatorri bereko beste fitxetara sinkronizatu daiteke.

## Erabiltzea

Adibidea honako iturritik: [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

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
    zh: [['Ongi etorri', ['Kaixo,', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Konfiguratu onartzen diren hizkuntzak, hasierako hizkuntza eta asincrono hizkuntza-pakete kargatzailea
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
// Hizkuntza aldatzean, helburu hizkuntzako paketa automatikoki jaso eta aktibo dauden osagaien deialdi-atzerakorrak berrabiarazi
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Interfazea

### Egoera aldagaiak

- `LANG`: irakurketa bakarrik, unean indarrean dagoen hizkuntza-kodea esportatzen du
- `LANG_LI`: irakurketa bakarrik, konfigurazioan dauden hizkuntza erabilgarri guztien zerrenda esportatzen du

### langConf

`langConf(opts)` runtime konfigurazioa hasieratu edo eguneratu, izendatutako konfigurazio-objektu bat onartzen du:

- `lang_li`: erabilgarri dauden hizkuntza-kodeen arraila
- `lang`: zoriz ezarritako hasierako hizkuntza; baztertzean, hurrenez hurren irakurri `localStorage.L`, `lang_li[0]` edo `'zh'` ordezkatu
- `from_lang`: ordezteko iturburu hizkuntza-kodea
- `lang_map`: hizkuntza-kodetik ekoizpen hizkuntza-paketearen helbideera doan mapa-objektua
- `base`: ekoizpen paketearen bide-izen erlatiboaren prefixua, lehenetsita `'/'`
- `dev_base`: garapen moduan osagaiazko jaso bide-izen prefixua, lehenetsita `'/_i18n/'`
- `prod_load` / `dev_load`: pertsonalizatu asincrono kargatzaileak, hari-arte zubiteketa edo memoria-tesientzako egokiak

### langSet

`langSet(code)` uneko hizkuntza aldatu, lokal gordailua eguneratu eta `BroadcastChannel('webc:lang')` bidez itonberdin beste fitxetara sinkronizatu, ondoren zergabide guztiak jakarazi.

### onLang

`onLang(fn)` globalko hizkuntza-aldaketa deialdi-atzerakorra erregistratu; `LANG` hasieratuta badago, berehala behin exekutatu, eta desloturako funtzioa itzuli.

### $i18n

Konpilazio-aldeko leku-marka funtzioa. [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) bidez berri idatzita gabe exekuzio-aldian zuzenean deitu bada, salaketa bat jaurtitzen du.

### Konpilazio-emaitzaren runtime interfazea

Beheko funtzioak konpilazio-pluginek edo osagai independienteen paketagailuek automatikoki sortzen dituzte deialdi gisa:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`: esportazio independienteentzat eta online URL osagaientzako auto-egokitutako behar-beharko kargatze lotura; `langConf` ez bada esplizituki deitu, hurrenez hurren `localStorage.L`, `navigator.language` eta `from_lang` txertatu hasierako hizkuntza bilatzeko, eta `new URL(base_rel + lang + '.js', meta_url)` bidez kargatu eta biltegiratu hizkuntza-paketa
- `i18nReg(comp_id, apply)`: ekoizpenezko pakete-osoko moduan osagai ID lotu, pakete-osoa jaso ondoren `bundle_li[comp_id]` bidez `apply` deitu, eskaera zenbakien bidez paraleloan desordenatutako gainkapatzea saihesteko
- `i18nDev(comp_key, apply)`: garapen moduan `comp_key` arabera osagai bakarreko sarrera jaso, eta bertsio-zenbakiaren berrizkako hook-a erregistratu
- `i18nDevDrop(comp_key)`: garapen moduan osagaiaren bertsio-zenbakia automatikoki goratu, osagai horren cache-a garbitu eta berehala uneko sarrera berriz jaso
- `devUrl(comp_key, code)`: `?v=` cache-burutzeko parametroa duen garapen paketearen eskaera URLa kalkulatu
- `i18nApply(code, bundle_li)`: Lynx-en nagusi harkak atzealdean bidalitako datuak jaso ondoren ekoizpen cache-an inportatu eta hizkuntza aplikatu
- `i18nReset()`: runtime cache-a berrezarri, `BroadcastChannel` itxi eta zergabideak eta konfigurazio-egoera garbitu, unitate-tesien isolamendurako

### tplBind

`@webc.site/i18n/tpl.js`-tik inportatu:

- `tplBind(entry_li)`: Lynx-en compact fragment arrailak (oso zenbaki arruntek parametro jatorrikoen interpolazio indizea adierazten dute, elementu bakarreko arraila `[idx]`-k HTML ihes-interpolazioa adierazten du) deitu daitekeen kate edo closure funtzio bezala lotu.
