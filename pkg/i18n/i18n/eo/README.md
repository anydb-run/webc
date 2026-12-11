# @webc.site/i18n

Malpeza plurlingva rultempa statadministrado kaj laŭbezona ŝargilo.

Per `globalThis[Symbol.for('webc:i18n')]` dividatas realtempa statbuso, certante ke pluraj enretaj enimportitaj komponentoj aŭ miksitaj ŝargaj instancoj en la nuna tabpaĝo realtempe sinkronigas lingŝanĝojn, kaj oni povas sinkronigi per `BroadcastChannel` al aliaj samfontaj tabpaĝoj.

## Uzado

Ekzemplo el [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js)：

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
    zh: [['Bonvenon', ['Saluton,', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Konfiguru la subtenatajn lingvojn, la komencan lingvon kaj la asinĥronan lingvopakan ŝargilon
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
// Post lingvŝanĝo, aŭtomate ŝargu la celan lingvopakon kaj relanu la aktivitajn komponentajn rekomendojn
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Interfaco

### Statvaroj

- `LANG`：nurlegebla eksporto de la nune valida lingvokodo
- `LANG_LI`：nurlegebla eksporto de la tuta uzebla lingvolistoj en la konfiguro

### langConf

`langConf(opts)` inicializas aŭ ĝisdatigas la egzekuttempan konfiguron, akceptante nomatan konfiguran objekton：

- `lang_li`：masivo de uzeblaj lingvokodoj
- `lang`：devige difinita komenca lingvo; se ĝi estas preterlasita, oni sinsekve legas `localStorage.L`, `from_lang`, `lang_li[0]` aŭ revenas al `'zh'`
- `from_lang`：falia fonta lingvokodo
- `lang_map`：mapobjekto de lingvokodoj al produktaj lingvopakaj adresoj
- `base`：relativa voja antaŭsufikso por produktaj pakoj, defaŭlte `'/'`
- `dev_base`：antaŭsufikso por po-komponenta ŝargado en developer-reĝimo, defaŭlte `'/_i18n/'`
- `prod_load` / `dev_load`: Alĝustigeblaj asinkronaj ŝargiloj, taŭgaj por personigita distribuado aŭ memortestado.

### langSet

`langSet(code)` ŝanĝas la nunan lingvon, ĝisdatigas la lokan ŝparadon kaj sinkronigas per `BroadcastChannel('webc:lang')` al aliaj samfontaj tabpaĝoj, poste sciigas ĉiujn abonantojn.

### onLang

`onLang(fn)` registras globalan lingvŝanĝan rekomendon; se `LANG` jam estas inicializita, ĝi tuj eksekutitos unufoje kaj revenigas malallogitan funkcion.

### $i18n

Kompilepoka lokunokupanta markofunkcio. Se direkte alvokata en egzekuttempo sen antaŭa pritraktado per [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile), ĝi lanĉos eraron.

### Egzekuttempa interfaco de la kompilitaj produktoj

La sekvaj funkcioj estas aŭtomate generataj kaj alvokataj de la kompila plugino aŭ de la sendependa komponenta pakaĵilo：

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`：memhela po-bezona ŝarga ligo por sendependaj eksportoj kaj enretaj URL-komponentoj; se `langConf` ne estas eksplicite alvokata, la komenca lingvo kongruas laŭvice el `localStorage.L`, `navigator.language` kaj `from_lang`, kaj la lingvopako estas ŝargata kaj kaŝmemore konservata laŭ `new URL(base_rel + lang + '.js', meta_url)`
- `i18nReg(comp_id, apply)`：ligo de komponenta ID en produktaj tuta-paka reĝimo; post ŝargado de la tuta pakaĵo, `apply` alvokatas per `bundle_li[comp_id]`, kun petnumero por malpermesi konkuran maldeman superenigon
- `i18nDev(comp_key, apply)`：en developer-reĝimo ŝargas ensinglan komponentan vortaron laŭ `comp_key` kaj registras versian ĝisdatigan ĝokion
- `i18nDevDrop(comp_key)`：en developer-reĝimo aŭtomate pligrandigas la komponentan version, forigas la komponentan kaŝmemoron kaj tuj reŝargas la nunan vortaron
- `devUrl(comp_key, code)`：kalkulas la developer-pakan petan URL-n kun la `?v=` kaŝmemorrompa parametro
- `i18nReset()`：restarigas la egzekuttempan kaŝmemoron, fermas `BroadcastChannel` kaj malplenigas la abonon kaj konfiguran staton, por izolita uzo en unuaj testoj
