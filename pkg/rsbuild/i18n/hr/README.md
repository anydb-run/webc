# @webc.site/rsbuild

Kompilacijski dodatak, provjeravač stilova i generator zajedničkog početnog koda za [Rsbuild](https://rsbuild.dev/) namijenjen webcu.

Zadužen je za spajanje kompilacije Stylusa i provjere stilskih ograničenja između komponenti, preoblikovanje makroa `$i18n` prema granicama komponenti/demonstracija, pružanje jezičnih paketa po potrebi tijekom faze razvoja te SSE sučelja za vruće osvježavanje, a također generira preslikavanje putanja u vrijeme izvršavanja i početni kod.

## Korištenje

Primjer iz [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Generira konfiguraciju s dodacima za kompilaciju WebC Stylusa i $i18n
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Provjerava pravila komponentinskih stilova (zabrana međukomponentne @import u _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Sučelje

### rsbuildConf

`rsbuildConf(opts = {})` generira potpuni objekt konfiguracije za Rsbuild:

- `cwd`: korijenski direktorij projekta, zadan je `process.cwd()`.
- `entry`: ulazni objekt za Rsbuild, primjerice `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: izlazni direktorij, relativan na `cwd`, zadan je `'dist'`.
- `html_template`: putanja do predloška stranice, djeluje samo ako HTML dodatak nije onemogućen.
- `asset_prefix`: prefiks adresa resursa; ako se izostavi, upotrebljava se zadana vrijednost Rsbuilda.
- `clean_dist`: određuje treba li prije izgradnje očistiti izlazni direktorij; zadan je uključen u produkcijskom načinu rada.
- `flat_hash`: kada je postavljeno na `true`, resursi se raspoređuju ravno u korijenski direktorij izlaza, uz 12-znamenkasti hash sadržaja i nastavak naveden u `flat_ext_li`. Ovaj se način upotrebljava za pregled demonstracije i izgradnju web-mjesta.
- `single_bundle`: kada je postavljeno na `true`, isključuju se asinkroni blokovi koda i ugrađeni stilovi, a slike i drugi resursi pretvaraju se u Data URL-ove kako bi se generirao jedan samostojeći paket.
- `imports`: preslikavanje vanjskih ovisnosti; ključevi su nazivi modula ili prefiksi koji završavaju `/`, a podudarni uvozi ostaju kao izvorni vanjski uvozi ESM-a.
- `flat_ext_li`: popis nastavaka `[js, css, font, svg, png]` u načinu `flat_hash`, zadan je `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`: izvorni jezik, zadan je `zh`.
- `is_prod`: određuje je li uključen produkcijski način rada, zadan je `false`. Nakon uključivanja postavlja se `mode: 'production'` i prosljeđuje dodatku.
- `manifest` i `demo_manifest`: popisi jezičnih paketa u produkcijskom načinu rada, koji se upotrebljavaju za generiranje `i18nReg` i `i18nDemo`.
- `define`: tablica zamjene konstanti tijekom kompilacije.
- `disable_html`: kada je postavljeno na `true`, onemogućuje HTML dodatak.
- `emit_manifest`: kada je postavljeno na `true`, generira se manifestna datoteka Rsbuilda.
- `onI18n`: povratna funkcija za ažuriranje rječnika `onI18n(comp_key)`; ako se izostavi, ažuriranje se šalje putem SSE-a.
- `extra_plugins`: popis dodataka Rsbuilda koji se dodaju nakon dodataka WebC-a.
- `extra_alias`: putovni aliasi koji se dodaju nakon aliasa za vrijeme izvršavanja i mogu nadjačati ugrađena preslikavanja.

Konfiguracija uvijek upotrebljava okruženje `web`, a pri nadzoru zanemaruje direktorije `.git`, `node_modules` i `i18n` na bilo kojoj razini.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` izlazi iz zadanog ulaza, a sva se polja mogu izostaviti. `cwd` je zadan kao `process.cwd()`, `from_lang` kao `zh`, `is_prod` kao `false`, a manifesti kao prazni objekti.

Prefiks razvojnog zahtjeva `DEV_I18N_PREFIX` i putanja toka događaja `I18N_WATCH_PATH` izvoze se iz `@webc.site/rsbuild/const.js` i iznose `/_i18n/` odnosno `/_i18n_watch`. Ponašanje dodatka obuhvaća:

- Prije pretvaranja datoteka `.styl` izvršava se `stylCheck`, a zatim se kompiliraju pomoću `@1-/stylus`.
- Predlošci `.pug` kompiliraju se u module za ažuriranje DOM-a na strani preglednika.
- Pomoću `i18nFile` iz `@webc.site/compile` pretvaraju se moduli koji uvoze makro `$i18n`. Pronalazi se najbliži `i18n/<from_lang>/_.nt` iznad trenutne lokacije, a granica direktorija `demo/` automatski ograničava pretraživanje kako bi se spriječila neželjena uporaba izraza iz samog komponentnog tijela u datotekama demonstracije.
- U produkcijskom načinu rada izrazi iz glavnog paketa kompiliraju se iz `manifest` u `i18nReg`, dok se izrazi iz demonstracijskog paketa kompiliraju iz `demo_manifest` u `i18nDemo`.
- Razvojni poslužitelj pruža API `/_i18n/<comp_key>/<lang>.js` za kompilaciju po zahtjevu i SSE-poruke na putanji `/_i18n_watch`. Nakon promjene datoteke `.nt` poziva se `onI18n(comp_key)`; ako se izostavi, poruka se šalje svim SSE klijentima.

### boot i runtimeMapBuild

Uvozi se iz `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: analizira stvarne putanje za `@webc.site/rsbuild/css.js` i `@webc.site/pugc/rt.js` te vraća `{ alias, dl_map }`. `alias` služi Rsbuildu za razrješavanje uvoza runtimea, dok `dl_map` preslikava nazive modula u `[naziv preuzete datoteke, apsolutna putanja]`.
- `i18nBootCode(opts)`: generira niz koda za inicijalizaciju jezika. `opts` podržava sljedeća polja:
  - `ui_root`: direktorij komponenti, koji se upotrebljava za pronalaženje `ui/$i18n/_.js`.
  - `lang_li`: popis dostupnih jezika.
  - `from_lang`: izvorni jezik, zadan je prazan niz.
  - `lang_expr`: niz izraza koji se prosljeđuje kao početni jezik; ako se izostavi, runtime ga detektira.
  - `lang_hash_li`: popis hasheva jezičnih paketa za cijelo web-mjesto; ako se proslijedi, generira se `setPacks(lang_base, lang_hash_li)`.
  - `lang_base`: prefiks jezičnih paketa, zadan je `'/'`.
  - `dev_watch`: kada je postavljeno na `true`, uvozi `devWatch` iz `$i18n/dev.js` i povezuje ga s tokom događaja vrućeg ažuriranja.

### stylCheck i stylCompile

Uvozi se iz `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: provjerava pojavljuju li se pravila `@import` u svim datotekama koje završavaju `/_.styl`. Ako se otkrije upućivanje na komponentu izvan trenutne komponente, baca strukturiranu pogrešku `[10, message]` i upućuje na uvoz u `_.js`.
- `stylCompile(code, file_path)`: najprije izvršava `stylCheck`, a zatim kompilira u CSS niz koji zadržava izvorne ugniježđene strukture pomoću `@1-/stylus`. Ovaj se ulaz zajednički upotrebljava za razvojni pregled, izgradnju web-mjesta i distribuciju komponenti.

### Umetanje stilova i tok događaja

- Uvozi se iz `@webc.site/rsbuild/css.js`. Umetne tekst stila u navedeni dokument ili Shadow Root, uklanja duplikate prema kontejneru te vraća umetnuti `CSSStyleSheet` ili element `<style>`; u slučaju duplikata ili nevaljanosti vraća `null`.
- Umetne u dokument poveznicu s tablicom stilova koja upućuje na `url`, uklanja duplikate prema adresi te vraća element `<link>` ili `null`.
- `sseHub()`: Uvozi se iz `@webc.site/rsbuild/sse.js` i vraća `{ serve, broadcast, close }`. `serve(req, res)` preuzima SSE odgovor, `broadcast(data = 'reload')` šalje poruku svim klijentima, a `close()` prekida i briše sve klijente.
