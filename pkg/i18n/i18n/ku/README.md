# @webc.site/i18n

Rêvebirina rewşa dema pêkanînê ya sivik û pirzimanî û barînera li gorî daxwazê.

Bi `globalThis[Symbol.for('webc:i18n')]` ve bus-ê rewşa rasterast parve dike, ku piştrast dike ku komponentên online-î yên bûyî an instance-ên barkirinê yên tevlihev di navgih-ê niha de guherînên zimanê bi awayê rasterast hevaheng bikin, û dikare bi `BroadcastChannel` ve bi navgihên din ên heman çavkaniyê re hevaheng bibe.

## Bikaranîn

Demo ji [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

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
    [['Pêşwazî dikin', ['Silav, ', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Dilên piştgirîkirî, zimanê destpêkê û loader-ê pakkên ziman ên asînkrûn veavakirin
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
// Piştî guherîna zimanê, pakkê zimanê armancê bi xweber bikişîne û callback-ên komponentên çalak ji nû bimeşîne
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Rûsazî

### Guherbarên rewşê

- `LANG`: Kodê zimanê niha bi bandur, bi tenê-xwîn derdikeve
- `LANG_LI`: Lîsteya hemû zimanên gihîştbar di veavakirinê de, bi tenê-xwîn derdikeve

### langConf

`langConf(opts)` veavakirina runtime-ê destpêkê an nûve dike, objeya navdar a veavakirinê qebûl dike:

- `lang_li`: Çepa kodên zimanên gihîştbar
- `lang`：zimanê destpêkê yê bi zorê diyarkirî; dema ku nayê diyarkirin, bi rêzê `localStorage.L`、`from_lang`、`lang_li[0]` tê xwendin an jî vedigere `'zh'`
- `from_lang`: Kodê zimanê çavkaniya veberdanê
- `lang_map`: Objeya nîşandina kodên zimanan ber bi adreseya pakkên zimanê berhemkirî
- `base`: Pêşgira rêya nîspî a pakkên berhemkirî, bi destpêkê `'/'`
- `dev_base`: Pêşgira rêya bikişîna bi komponentî di modaya pêşxistinê de, bi destpêkê `'/_i18n/'`
- `prod_load` / `dev_load`: barînerên asînkron ên xwerûkirî, ji bo belavkirina xwerûkirî an ceribandina bîrê guncaw in

### langSet

`langSet(code)` zimanê niha diguhêre, bîrê cihê nûve dike û bi `BroadcastChannel('webc:lang')` ve bi navgihên din ên heman çavkaniyê re hevaheng dike, paşê hemû aboneyan agahdar dike.

### onLang

`onLang(fn)` callback-ê guherîna zimanê gerdûnî qeyd dike; heke `LANG` destpêk kirî be, yek car rasterast dimeşîne, û fonksiyona veqetandinê vedigerîne.

### $i18n

Fonksiyona nîşana cihê vala di dema kompîlê de. Heke bêyî guherandina ji hêla [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) ve di dema xebatê de rasterast were xwestin, xeletî tê belavkirin.

### Rûsaziya runtime-ê encamên kompîlê

Fonksiyonên jêrîn bi awayekî xwerû ji hêla plugin-ê kompîlê an pakêkera komponentên serbixwe ve tên xweber çêkirin:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`: Girêdana barkirina li gorî daxwazê ya xwe-pêkhatî ji bo komponentên export-ê serbixwe û URL-ê online; dema `langConf` bi awayekî zelal nayê xwestin, bi rêzê ji `localStorage.L`, `navigator.language` û `from_lang` zimanê destpêkê tê nîşandan, û bi `new URL(base_rel + lang + '.js', meta_url)` pakkê zimanê tê barkirin û navberkirin
- `i18nReg(comp_id, apply)`: Di modaya paka tevahî ya berhemkirî de ID-ya komponentê girê dide, piştî bikişîna paka tevahî bi `bundle_li[comp_id]` `apply` dixwîne, bi hejmarê daxwazê ji bo pêşîlêgirtina serkirina der-ji-rêz a berhevdar
- `i18nDev(comp_key, apply)`: Di modaya pêşxistinê de bi `comp_key` gotinê komponentekî tenê bikişîne û kûka nûvekirina hejmarê versiyonê qeyd dike
- `i18nDevDrop(comp_key)`: Di modaya pêşxistinê de hejmarê versiyona komponentê zêde dike, navbera wê komponentê paqij dike û gotinên niha ji nû bikişîne
- `devUrl(comp_key, code)`: URL-ê daxwaza paka pêşxistinê bi parametreya qetera navberê `?v=` hesab dike
- `i18nReset()`: Navbera runtime-ê ji nûve dike, `BroadcastChannel` digire û rewşa abonetî û veavakirinê vala dike, ji bo veqetandina testa yekîneyî tê bikaranîn
