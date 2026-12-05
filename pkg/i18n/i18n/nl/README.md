# @webc.site/i18n

Lichtgewichtige meertalige runtime-statusbeheer- en op-aanvraag-laadmodule voor Web en [Lynx](https://lynxjs.org/).

Via een gedeelde real-time statusbus op `globalThis[Symbol.for('webc:i18n')]` wordt gegarandeerd dat meerdere online geïmporteerde componenten of hybride laad-instanties de taalschakeling in de huidige tab real-time synchroniseren, en via `BroadcastChannel` naar andere tabs op dezelfde herkomst gesynchroniseerd kunnen worden.

## Gebruik

Demo uit [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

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

// Ondersteunde talen, initiële taal en asynchrone talpakket-loader configureren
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
// Na taalschakeling het doel-talpakket automatisch ophalen en actieve componentcallbacks opnieuw uitvoeren
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Interface

### Statusvariabelen

- `LANG`: read-only export van de huidig geldende taalkode
- `LANG_LI`: read-only export van de volledige lijst met beschikbare talen in de configuratie

### langConf

`langConf(opts)` initialiseert of bijwerkt de runtime-configuratie en accepteert een genamed configuratieobject:

- `lang_li`: matrix van beschikbare taalcodes
- `lang`: geforceerde initiële taal; bij weglating wordt in volgorde gelezen uit `localStorage.L`, `lang_li[0]` of terugevallen naar `'zh'`
- `from_lang`: fallback-brontaalkode
- `lang_map`: mappingsobject van taalcodes naar productietalpakket-URL's
- `base`: relatieve padvoorvoegsel voor productiepakketten, standaard `'/'`
- `dev_base`: padvoorvoegsel voor component-specifieke ophaling in de ontwikkelmodus, standaard `'/_i18n/'`
- `prod_load` / `dev_load`: aangepaste asynchrone loaders, geschikt voor bridging tussen threads of geheugentests

### langSet

`langSet(code)` schakelt de huidige taal, werkt de lokale opslag bij en synchroniseert via `BroadcastChannel('webc:lang')` naar andere tabs op dezelfde herkomst, waarna alle abonnees worden ingelicht.

### onLang

`onLang(fn)` registreert een globale taalextraheer; indien `LANG` al geïnitieerd is, wordt hij onmiddellijk één keer uitgevoerd en wordt een ontkoppelingsfunctie teruggegeven.

### $i18n

Compile-time placeholder-markeringsfunctie. Indien niet herschreven door [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) en rechtstreeks op runtime aangeroepen, gooit de functie een exceptie.

### Runtime-interface van compiled artefacten

De onderstaande functies worden automatisch gegenereerd en aangeroepen door de compileplug-in of de standalone component-bundler:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`: zelfstandige op-aanvraag-laadbinding voor standalone exports en online-URL-componenten; wanneer `langConf` niet expliciet is aangeroepen, wordt de initiële taal in volgorde gematcht uit `localStorage.L`, `navigator.language` en `from_lang`, waarna het talpakket geladen en ge-cachegd wordt via `new URL(base_rel + lang + '.js', meta_url)`
- `i18nReg(comp_id, apply)`: productiemodus-geheelbundelmodus die een component-ID koppelingsvoert; na het ophalen van het geheelbundel wordt `apply` aangeroepen met `bundle_li[comp_id]`, met een verzoekvolgnummer ter voorkoming van gelijktijdige onjuiste volgorde-overwrites
- `i18nDev(comp_key, apply)`: ontwikkelfunctie die per `comp_key` enkele-componenttermen ophaalt en een versienummers-vervrij-haak registreert
- `i18nDevDrop(comp_key)`: in deontwikkelingsmodus verhoogt het componentversienummer, wist de cache van dit component en haalt de huidige termen onmiddellijk opnieuw op
- `devUrl(comp_key, code)`: berekent de ontwikkelpakket-aanvraag-URL met een `?v=` cache-busting-parameter
- `i18nApply(code, bundle_li)`: na ontvangst van achtergrondgegevens door de Lynx-main-thread worden ze in de productie-cache geïnjecteerd en de taal toegepast
- `i18nReset()`: reset de runtime-cache, sluit de `BroadcastChannel` en wist de abonnee- en configuratiestatus, voor isolatie in unit tests

### tplBind

Geïmporteerd uit `@webc.site/i18n/tpl.js`:

- `tplBind(entry_li)`: bindt een Lynx-compact fragmentarray (gewone integers stellen ruwe parameter-interpolatie-indexen voor, een-elementarrays `[idx]` stellen HTML-ge-escapte interpolatie voor) aan als aanroepebare string of closure-functie.
