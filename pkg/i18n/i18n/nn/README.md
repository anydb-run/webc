# @webc.site/i18n

Ein lettvekta fleirspråkleg kjøretidstilstandsforvaltar og lastar-etter-behov som spenner over Web og [Lynx](https://lynxjs.org/).

Delet ein reelltidsstatusbuss via `globalThis[Symbol.for('webc:i18n')]`, som sikrar at fleire online-importerte komponentar eller blanda lastingsinstansar synkroniserer språkbytte i reeltid i den gjeldande fanen, og som kan synkroniserast til andre same-oppfavs faner via `BroadcastChannel`.

## Bruk

Demonstrasjon frå [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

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
    zh: [['Velkomen til bruk', ['Hallo,', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Konfigurerer støtta språk, startspråk og asynkron språkpakkelaster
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
// Etter språkbytte henta automatisk mål-språkpakka og køyr aktive komponent-tilbakekall
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Grensesnitt

### Tilstandsvariablar

- `LANG`: berre-lesbar eksport av gjeldande språkkode
- `LANG_LI`: berre-lesbar eksport av lista over alle tilgjengelege språk i konfigurasjonen

### langConf

`langConf(opts)` initierar eller oppdaterar kjøretidskonfigurasjonen og tek imot eit navngitt konfigurasjonsobjekt:

- `lang_li`: matrise av tilgjengelege språkkodar
- `lang`: påtvingt startspråk; ved utelating lesast i rekkjefølgje `localStorage.L`, `lang_li[0]` eller tilbakefall til `'zh'`
- `from_lang`: koden for tilbakeslagskildespråket
- `lang_map`: mappingsobjekt frå språkkodar til produksjonsspråkpakkadresse
- `base`: relativ stammprefiks for produksjonspakkar, standardverdi `'/'`
- `dev_base`: stammprefiks for komponentbasert henting i utviklingsmodus, standardverdi `'/_i18n/'`
- `prod_load` / `dev_load`: eigne asynkrone lastarar, eigna for bro mellom trådar eller minnetester

### langSet

`langSet(code)` byttar det gjeldande språket, oppdaterer lokal oppbevaring og synkroniserer til andre same-oppfavs faner via `BroadcastChannel('webc:lang')`, og varslar deretter alle abonnentar.

### onLang

`onLang(fn)` registrerer eit globalt språkendringstilbakekall; om `LANG` allereie er initialisert, vert det køyrt uma gang medeins, og ei avbindingsfunksjon vert returnert.

### $i18n

Kompileringstidsplassholdermerkefunksjon. Kallast ho direkte i kjøretid utan å ha vore omlaga av [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile), kastast det ein unntak.

### Kjøretidsgrensesnitt for kompilerte produkt

Følgjande funksjonar vert automatisk genererte og kalla av kompilersplugins eller fryståande komponentpakkar:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`: sjølvomfattande, etterspørselbasert lastebinding for uavhengig eksport og onlin-URL-komponentar; om `langConf` ikkje er kalla eksplisitt, finnest startspråket i rekkjefølgje frå `localStorage.L`, `navigator.language` og `from_lang`, og språkpakka lastast og cached ved `new URL(base_rel + lang + '.js', meta_url)`
- `i18nReg(comp_id, apply)`: produksjonsheilepakke-modus som binder komponent-ID; etter henting av heilepakka kallast `apply` med `bundle_li[comp_id]`, med requestssekvens for å hindre parallelle kaotiske overskrivingar
- `i18nDev(comp_key, apply)`: utviklingsmodus som hentar éin komponent sin ordtutgjingar etter `comp_key`, og registrerer ein versjonsnummer-friskjeringkrokk
- `i18nDevDrop(comp_key)`: i utviklingsmodus aukar komponentversjonsnummeret, ryddar komponent-cachea og hentar om aktuelle ordtutgjingar medeins
- `devUrl(comp_key, code)`: reknar ut utviklingspakkeforespurnads-URL med `?v=` cachebrotarparameter
- `i18nApply(code, bundle_li)`: mottar data frå bakgrunnsprosess i Lynx-hovudtråden, injiserer i produksjonscache og brukar språket
- `i18nReset()`: nullstiller kjøretidscache, lukkar `BroadcastChannel` og ryddar abonnement og konfigurasjonstilstand, til bruk i einheits-testisolasjon

### tplBind

Importerast frå `@webc.site/i18n/tpl.js`:

- `tplBind(entry_li)`: bindar Lynx-kompakte fragmentmatrisar (vanlege heiltal markerer råparameterinterpoleringsindeks, énelement-array `[idx]` markerer HTML-unngjengd interpolering) til kallelege strengar eller lukka funksjonar.
