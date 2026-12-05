# webc

Sistem funkcionalnih komponent brez okvira in orodna veriga za gradnjo za Web in Lynx.

Vsaka komponenta shranjuje izvorno kodo, sloge, večjezične vnose in vstopno točko za predogled v samostojnem imeniku; faza gradnje podpira izvoz nativnih ESM izdelkov brez odvisnosti od npm, ki jih je mogoče neposredno prenesti in spremeniti ali uvoziti prek spletnega URL `import`.

Na podlagi [oxc-parser](https://www.npmjs.com/package/oxc-parser) v fazi prevoda prepisuje klice `$i18n` v dostop do jezikovih paketov po lokacijskem kazalniku; pri preklopu jezika osveži besedilo vmesnika na mestu, brez ponovnega nalaganja strani.

V razvojnem obdobju nalaga vnoše po komponenti po zahtevanju s podporo tople posodobitve; samostojni izdajni paketi po komponenti nalagajo ustrezen jezik po zahtevanju; celotna gradnja spletnega mesta združi vsebino po jeziku v datoteke s ključem vsebine, voljno naloži v shranjevanje objektov ali zapiše v lokalni imenik.

## Namestitev

Globalna namestitev orodja za ukazno vrstico (najprej namestite [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Uporaba

Ustvarjanje komponent, zagon predogleda razstavitvene strani, dvokoračna gradnja samostojnega paketa komponent in prenos v potrošniški projekt:

```sh
# Ustvarjanje ogrodja za novo komponento
webc new Alert

# Zagon predogleda razstavitvene strani vseh komponent
webc dev

# Zagon izoliranega razhroščevanja ene komponente (voljno vklopiti tok za razhroščevanje Lynx)
webc dev Copy --lynx

# Prvi korak: zgradite preberljive, prenosljive komponente brez odvisnosti npm v mapo dist/dl
webc dl

# Drugi korak: iz mape dist/dl zgradite dvoslojni paket za spletno URL reference in objavo npm v mapo dist/pub
webc pub

# Prenesite komponente in njihove odvisnosti iz CDN-ja ali lokalne mape v src/ui brez odvisnosti npm (brez spremembe package.json)
webc add Copy Toast -o src/ui

# Zgradite produkcijske vire celotne spletne strani in jezikovne pakete z vsebinskim hashem
webc build --target all
```

Produkte drugega koraka lahko uvozite tudi neposredno v brskalniku ali v kodi na strani prek spletne URL:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Struktura paketov

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): orodje za ukazno vrstico, ki združuje ogrodje, razhroščevanje, prevajanje, dvokoračno gradnjo, prenos brez odvisnosti npm in pakiranje celotne spletne strani
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): `$i18n` kompilator abstraktnega sintaktičnega drevesa, snemalnik odvisnosti uvoza in validator za preverjanje kompilacije `.nt` jezikovnih paketov
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): upravljanje večjezičnega stanja, globalni prečesni bus, porazdeljevanje prek zavihkov in nalaganje za delovanje na dveh straneh
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): vstavek za [Rsbuild](https://rsbuild.dev/), ki poenoto konfiguracije gradnje za Web in [Lynx](https://lynxjs.org/), ter posrednik za razstavno spletno stran
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): nativne operacije s vozli brskalnika, vbrizgavanje slogov,
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): dvostranska poravnana primitivna vozlišča na osnovi Lynx Element PAPI ter dvonitni most med glavnim vmesnikom in zaledjem
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): Minimalistična reaktivna posoda za vrednosti s čistimi funkcijami in primitivi za izpeljane naročnine

## Imenik komponent

Vsaka komponenta je nameščena pod `ui/<组件名>/` in vsebuje vse izvedbene in dokumentacijske vire:

- `_.js`: glavna vhodna točka komponente, izvaža funkcijo za priklop `(dom, ...args) => unmount`
- `_.styl`：[Stylus](https://stylus-lang.com/) slogi, ki se pišejo v območju korenskega razreda komponente, brez medkomponentnega `@import`
- `i18n/<jezik>/_.nt`：enora raven zložene ključ-vrednostne zapise s predložno interpolacijo [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
- `i18n/<jezik>/README.md`：dokumentacija komponente, pri kateri se naslov na prvi vrstici uporablja za povzetek kazala spletnega mesta
- `demo/`：samostojna vstopna točka za predogled, samodejno preskočena pri gradnji samostojnega paketa za prenos

## Vgrajene komponente

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box)：vsebnik v obliki kartice z oznako in večvrstičnim opisom
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy)：Gumb za enokliksko kopiranje, z statusnim obvestilom in samodejnim ponastavljanjem
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n)：Spustni izbernik jezika
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll)：Prilagojen plavajoči drsni trak za več platform
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab)：Plošča z zavihki za preklapljanje stanja
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast)：Lahko opozorilo na vrhu, podpira samodejno zapiranje, zamenjavo v vrsti in izhod s pritiskom Esc

## Nastavitve za prevajanje

Ob izvedbi `webc tran` ali ob predaji `--tran` v ukazu gradnje se prek [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) prevedejo vstavke `.nt` in dokumentacija.

Primer `i18n.nt` v korenskem katalogu repozitorija:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`：Sklicni znak za katalog, ki bo podprt prevodnemu preiskovanju
- `from`：Koda izvornega jezika
- `to`：Seznam kod ciljnega jezika; če ni podan, se prevede v vse privzete ciljne jezike orodja

Opis vmesnikov posameznih podpaketov ter celoten seznam parametrov ukazne vrstice so podrobno opisani v dokumentaciji [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli).
