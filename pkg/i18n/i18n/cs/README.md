# @webc.site/i18n

Lehký vícejazyčný runtime pro správu stavu a načítání na vyžádání napříč Webem a [Lynx](https://lynxjs.org/).

Prostřednictvím `globalThis[Symbol.for('webc:i18n')]` sdílí sběrnici stavu v reálném čase, takže více online importovaných komponent nebo smíšených instancí načítaných dynamicky synchronně přepínají jazyk v aktuální kartě; synchronizaci lze prostřednictvím `BroadcastChannel` rozšířit i na jiné karty téhož původu.

## Použití

Demonstrace pochází z [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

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
    zh: [['Vítejte', ['Dobrý den, ', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Konfigurace podporovaných jazyků, výchozího jazyka a asynchronního načítávače jazykových balíčků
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
// Po přepnutí jazyka se automaticky stáhne příslušný jazykový balíček a znovu spustí se aktivované komponentní callbacky
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Rozhraní

### Stavové proměnné

- `LANG`: pouze pro čtení; exportuje aktuálně použitý kód jazyka
- `LANG_LI`: pouze pro čtení; exportuje seznam všech jazyků uvedených v konfiguraci

### langConf

`langConf(opts)` inicializuje nebo aktualizuje runtime konfiguraci a přijímá objekt s pojmenovanými konfiguračními možnostmi:

- `lang_li`: pole kódů dostupných jazyků
- `lang`: povinně zadaný výchozí jazyk; pokud není uveden, postupně se přečte `localStorage.L`, `lang_li[0]` nebo se použije výchozí hodnota `'zh'`
- `from_lang`: kód jazyka, ze kterého se při selhání přechází
- `lang_map`: objekt mapující kódy jazyků na adresy výrobních jazykových balíčků
- `base`: předpona relativní cesty k výrobním balíčkům, výchozí hodnotou je `'/'`
- `dev_base`: předpona cesty pro načítání balíčků podle komponent ve vývojovém režimu, výchozí hodnotou je `'/_i18n/'`
- `prod_load` / `dev_load`: vlastní asynchronní načítávače vhodné pro propojení napříč vlákny nebo testování v paměti

### langSet

`langSet(code)` přepne aktuální jazyk, aktualizuje místní úložiště, synchronizuje změnu prostřednictvím `BroadcastChannel('webc:lang')` s ostatními kartami téhož původu a následně informuje všechny přihlášené odběratele.

### onLang

`onLang(fn)` zaregistruje globální callback pro změny jazyka; pokud již byl `LANG` inicializován, spustí se okamžitě a funkce vrátí funkci pro odhlášení.

### $i18n

Funkce pro kompilační zástupné značky. Při přímém volání v runtime bez úpravy pomocí [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) vyvolá výjimku.

### Runtime rozhraní kompilovaných výstupů

Následující funkce automaticky generují a volají kompilační pluginy nebo samostatné balíčkovače komponent:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`: samostatné navázání načítání na vyžádání určené pro nezávislé exporty a online komponenty s adresou URL; pokud není explicitně volána `langConf`, hledá výchozí jazyk postupně v `localStorage.L`, `navigator.language` a `from_lang`, načte jazykový balíček podle vzorce `new URL(base_rel + lang + '.js', meta_url)` a uloží ho do mezipaměti
- `i18nReg(comp_id, apply)`: naváže komponentní ID pro režim celého výrobního balíčku; po stažení celého balíčku zavolá `apply` pomocí `bundle_li[comp_id]` a s požadavkovým pořadovým číslem zabrání souběžnému přepsání v nesprávném pořadí
- `i18nDev(comp_key, apply)`: ve vývojovém režimu stáhne položky pro jednotlivou komponentu podle `comp_key` a zaregistruje hook pro aktualizaci verze
- `i18nDevDrop(comp_key)`: ve vývojovém režimu zvýší verzi komponenty, vymaže její mezipaměť a okamžitě znovu načte aktuální položky
- `devUrl(comp_key, code)`: vypočítá URL požadavku na vývojový balíček s parametrem pro vynucení smazání mezipaměti `?v=`
- `i18nApply(code, bundle_li)`: po převzetí dat z pozadí hlavním vláknem Lynxu vloží data do výrobní mezipaměti a použije jazyk
- `i18nReset()`: resetuje runtime mezipaměť, zavře `BroadcastChannel` a vymaže stavy odběratelů i konfigurace; určeno k izolaci při jednotkových testech

### tplBind

Importujte z `@webc.site/i18n/tpl.js`:

- `tplBind(entry_li)`: naváže pole kompaktních fragmentů Lynxu (běžná celá čísla označují indexy interpolací původních parametrů, jednoprvková pole `[idx]` označují interpolace s HTML escapováním) na volatelný řetězec nebo uzavřenou funkci.
