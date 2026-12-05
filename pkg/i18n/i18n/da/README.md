# @webc.site/i18n

Let, multilingval runtime-tilstandsstyring og on-demand-loader over Web og [Lynx](https://lynxjs.org/).

Gennem `globalThis[Symbol.for('webc:i18n')]` deles en reel tidstandsbus, der sikrer, at flere online importerede komponenter eller blandet-loaderinstanser synkroniserer sprogskift i real tid på det aktuelle faneblad, og kan synkronisere til andre faneblade med samme herkomst via `BroadcastChannel`.

## Brug

Demo fra [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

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
    zh: [['Velkommen til', ['Hej,', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Konfigurer understøttede sprog, start sprog og asynkron sprogpakke-loader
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
// Ved sprogskift hentes mål-sprogpakken automatisk, og aktive komponent-tilbagekald køres igen
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Grænseflade

### Tilstandsvariabler

- `LANG`: Kun-læse-eksport af det aktuelt gældende sprogkode
- `LANG_LI`: Kun-læse-eksport af listen over alle tilgængelige sprog i konfigurationen

### langConf

`langConf(opts)` initialiserer eller opdaterer runtime-konfigurationen og accepterer et navngivet konfigurationsobjekt:

- `lang_li`: Array af tilgængelige sprogkoder
- `lang`: Eksplicit bestemt start sprog; ved udeladelse læses `localStorage.L`, `lang_li[0]` eller tilbagefalder til `'zh'` i rækkefølgen
- `from_lang`: Tilbagefaldskode for kilde-sprog
- `lang_map`: Mapping-objekt fra sprogkode til produktions-sprogpakke-URL
- `base`: Relativ sti-præfiks for produktionspakker, standard `'/'`
- `dev_base`: Præfiks for komponent-baseret henting i udviklingstilstand, standard `'/_i18n/'`
- `prod_load` / `dev_load`: Brugerdefinerede asynkrone loadere, velegnede til tværgående tråd-broer eller hukommelsestest

### langSet

`langSet(code)` skifter det aktuelle sprog, opdaterer lokal lagring og synkroniserer via `BroadcastChannel('webc:lang')` til andre faneblade med samme herkomst, hvorefter alle abonnenter underrettes.

### onLang

`onLang(fn)` registrerer global sprogændrings-tilbagekald; hvis `LANG` er initialiseret, udføres den med det samme én gang, og en afbindningsfunktion returneres.

### $i18n

Kompileringsfase-placeholder-funktion. Hvis den ikke er omdannet af [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) og kaldes direkte i runtime, kastes en undtagelse.

### Runtime-grænseflade for kompilerede produkter

Følgende funktioner genereres automatisk af kompileringsplugins eller uafhængige komponent-bundlere:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`: Selvstændig on-demand-læssebinding for uafhængige eksporter og online-URL-komponenter; ved ikke at have kaldet `langConf` eksplicit matcher start sproget sekventielt fra `localStorage.L`, `navigator.language` og `from_lang`, og loader og cacher sprogpakken via `new URL(base_rel + lang + '.js', meta_url)`
- `i18nReg(comp_id, apply)`: Produktions-hele-pakke-tilstand binder komponent-ID, henter hele pakken og kalder `apply` med `bundle_li[comp_id]`, med forespørgselssekvens til at forhindre konkurrente uordnet overskrivning
- `i18nDev(comp_key, apply)`: Udviklingstilstand henter enkeltkomponent-indsætninger efter `comp_key` og registrerer en versionsnummer-opsrydningshook
- `i18nDevDrop(comp_key)`: I udviklingstilstand inkrementeres komponentversionsnummeret, komponentens cache ryddes, og de aktuelle indsatninger hentes med det samme igen
- `devUrl(comp_key, code)`: Beregner udviklingspakkeforespørgsels-URL med `?v=` cache-brydelsesparameter
- `i18nApply(code, bundle_li)`: Indsprøjt i produktionscache og anvend sprog efter at Lynx-hovedtråden har modtaget data fra baggrunden
- `i18nReset()`: Nulstiller runtime-cache, lukker `BroadcastChannel` og rydder abonnementer og konfigurationstilstand, tilgængelig til isolering i enhedstests

### tplBind

Importeres fra `@webc.site/i18n/tpl.js`:

- `tplBind(entry_li)`: Binde Lynx-kompakte fragment-arrays (almindelige heltal repræsenterer rå parameterinterpolationsindeks, enkelt-element arrays `[idx]` repræsenterer HTML-escape interpolation) til kaldebar streng eller lukket funktion.
