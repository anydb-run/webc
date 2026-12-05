# @webc.site/i18n

Lahko večjezično upravljanje stanja v tekočem času in nalagalnik po potrebi za Web in [Lynx](https://lynxjs.org/).

Prek `globalThis[Symbol.for('webc:i18n')]` deli skupno vodilo stanja v realnem času, kar zagotavlja sinhronizacijo preklopa jezika v realnem času za več komponent, uvoženih prek mreže, ali instanc mešanih nalog v trenutnem zavihku; prek `BroadcastChannel` omogoča sinhronizacijo na druge zavihke iste izvorne domene.

## Uporaba

Razdemonstracija iz [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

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
    [['Dobrodošli', ['Živjo, ', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// konfiguracija podprtih jezikov, začetnega jezika in asinhronega nalagalnika jezikovnih paketov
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
// po preklopu jezika samodejno naloži ciljni jezikovni paket in ponovno zažene aktivne povratne funkcije komponent
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Vmesnik

### Spremenljivke stanja

- `LANG`: izvoz samo za branje trenutno veljavnega jezikovnega koda
- `LANG_LI`: izvoz samo za branje celotnega seznama vseh razpoložljivih jezikov iz konfiguracije

### langConf

`langConf(opts)` inicializira ali posodobi konfiguracijo v tekočem času, sprejme imenovani konfiguračni objekt:

- `lang_li`: polje jezikovnih kodov razpoložljivih jezikov
- `lang`: eksplicitno določen začetni jezik; če ni podan, se zaporedno prebere `localStorage.L`, `lang_li[0]` ali se kot povratna vrednost upošteva `'zh'`
- `from_lang`: jezikovni kod jezika, na katerega se povrne
- `lang_map`: objekt preslikave jezikovnih kodov na naslove produkcijskih jezikovnih paketov
- `base`: relativna predpona poti do produkcijskih paketov, privzeto `'/'`
- `dev_base`: predpona poti za nalaganje po komponentah v razvojnem načinu, privzeto `'/_i18n/'`
- `prod_load` / `dev_load`: lastni asinhroni nalagalniki, primeren za mostovanje med nitmi ali testiranje v pomnilniku

### langSet

`langSet(code)` preklopi trenutni jezik, posodobi lokalno shrambo in prek `BroadcastChannel('webc:lang')` sinhronizira na druge zavihke iste izvorne domene, nato obvesti vse naročnike.

### onLang

`onLang(fn)` registrira globalno povratno funkcijo za spremembe jezika; če je `LANG` že inicializiran, se takoj izvede enkrat in vrne funkcijo za razvezavo.

### $i18n

Funkcija za označevanje mestnih oznak v obdobju prevajanja. Če se v tekočem času pokliče neposredno, brez preoblikovanja s pomočjo [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile), vrže izjemo.

### Vmesnik produkta prevajanja v tekočem času

Spodnje funkcije samodejno generirajo klice prek prevodnega vtičnika ali samostojnega pakirala komponent:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`: samooskrbna naložitev po potrebi za samostojno izvožene in mrežne URL komponente; če `langConf` ni eksplicitno poklican, se začetni jezik določi s zaporednim ujemanjem iz `localStorage.L`, `navigator.language` in `from_lang`, ter naloži in predpomni jezikovni paket po `new URL(base_rel + lang + '.js', meta_url)`
- `i18nReg(comp_id, apply)`: v produkcijskem načinu celotnega paketa veže ID komponente, po naložitvi celotnega paketa pokliče `apply` s `bundle_li[comp_id]`, s številčno zaporedno zaščito pred kršitvijo vrstnega reda pri vzporednih zahtevah
- `i18nDev(comp_key, apply)`: v razvojnem načinu naloži posamezne zapise komponente po `comp_key` in registrira kljuko za osvežitev številke različice
- `i18nDevDrop(comp_key)`: v razvojnem načinu samodejno poveča številko različice komponente, izbriše predpomnilnik te komponente in takoj ponovno naloži trenutne zapise
- `devUrl(comp_key, code)`: izračuna URL zahteve za razvojni paket s parametrom `?v=` za preprečevanje predpomnilnika
- `i18nApply(code, bundle_li)`: Lynxova glavna nit po prejemu podatkov iz ozadja vstavi v produkcijski predpomnilnik in uporabi jezik
- `i18nReset()`: ponastavi predpomnilnik v tekočem času, zapre `BroadcastChannel` in počisti stanje naročil in konfiguracije, za izolacijo v sklopnih testih

### tplBind

Uvoz iz `@webc.site/i18n/tpl.js`:

- `tplBind(entry_li)`: veže polje kompjaktov fragmentov Lynx (običajne celoštevilčne vrednosti predstavljajo indekse interpolacije prvotnih parametrov, enotelesna polja `[idx]` predstavljajo interpolacijo s HTML prevzajem) v klicljivo vrstico ali zaprto funkcijo.
