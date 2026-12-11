# @webc.site/i18n

Lettvekts flerspråklig kjøringsperiode-tilstandsstyring og laster etter behov.

Deles en sanntids tilstandsbus via `globalThis[Symbol.for('webc:i18n')]` for å sikre at flere online importerte komponenter eller blandede lasteinstanser synkroniserer språkbytte i sanntid i gjeldende fane, og kan synkroniseres til andre faner med samme opphav via `BroadcastChannel`.

## Bruk

Demoen kommer fra [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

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
    zh: [['Velkommen til', ['Hei, ', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Konfigurer støttede språk, startspråk og asynkron språkpakkelaster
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
// Etter språkbytte hentes mål-språkpakken automatisk og aktive komponenttilbakemeldinger kjøres på nytt
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## API

### Tilstandsvariabler

- `LANG`: Bare lesbar eksport av gjeldende språkkode
- `LANG_LI`: Bare lesbar eksport av listen over alle tilgjengelige språk i konfigurasjonen

### langConf

`langConf(opts)` initialiserer eller oppdaterer runtime-konfigurasjonen og mottar et navngitt konfigurasjonsobjekt:

- `lang_li`: Array med koder for tilgjengelige språk
- `lang`: Det initiala språket som tvingas fram; om det utelämnas läses `localStorage.L`, `from_lang` och `lang_li[0]` i tur och ordning, annars faller tillbaka till `'zh'`
- `from_lang`: Tilbakefalls kilde-språkkode
- `lang_map`: Kartleggingsobjekt fra språkkoder til adresser for produksjonsspråkpakker
- `base`: Relativ stivei-prefiks for produksjonspakker, standard `'/'`
- `dev_base`: Prefiks for hentingssti per komponent i utviklingsmodus, standard `'/_i18n/'`
- `prod_load` / `dev_load`: Egendefinerte asynkrone lastere, egnet for tilpasset distribusjon eller minnetest

### langSet

`langSet(code)` bytter det gjeldende språket, oppdaterer lokalt lagring og synkroniserer til andre faner med samme opphav via `BroadcastChannel('webc:lang')`, før alle abonnenter varsles.

### onLang

`onLang(fn)` registrerer en global språkbytte-tilbakemelding; hvis `LANG` allerede er initialisert, kjører den umiddelbart én gang, og returnerer en funksjon for avregistrering.

### $i18n

Plassholder-markør for kompileringstid. Kaster en unntak hvis den kalles direkte under kjøring uten å ha blitt omskrevet av [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile).

### Runtime-grensesnitt for kompilerte produkter

Følgende funksjoner genereres og kalles automatisk av kompilerings-tillegget eller pakkebyggere for uavhengige komponenter:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`: Selvstendig binding for lasting ved behov, beregnet for uavhengige eksporter og online URL-komponenter. Hvis `langConf` ikke kalles eksplisitt, matchas startspråket fra `localStorage.L`, `navigator.language` og `from_lang` i denne rekkefølgen. Språkpakken lastes og cachelagres via `new URL(base_rel + lang + '.js', meta_url)`
- `i18nReg(comp_id, apply)`: Binding for komponent-ID i produksjonsmodus med hel pakke. Etter at hele pakken er hentet, kalles `apply` med `bundle_li[comp_id]`, med forespørselssekvens for å forhindre at koncurrente forespørsler overskriver hverandre i feil rekkefølge
- `i18nDev(comp_key, apply)`: I utviklingsmodus hentes oppføringer for en enkelt komponent basert på `comp_key`, og det registreres en oppdateringskrok for versjonsnummer
- `i18nDevDrop(comp_key)`: I utviklingsmodus inkrementeres komponentens versjonsnummer, cachen for komponenten slettes og gjeldende oppføringer hentes umiddelbart på nytt
- `devUrl(comp_key, code)`: Beregner URL for utviklingspakkeforespørsel med cache-brytende `?v=`-parameter
- `i18nReset()`: Tilbakestiller runtime-cachen, lukker `BroadcastChannel` og tømmer abonnementer og konfigurasjonstilstand, beregnet på isolering i enhetstester
