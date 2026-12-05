# webc

Senkadro-eca funkcia komponanta sistemo kaj konstru-iloĉeno tra Web kaj Lynx.

Ĉiu komponanto estas en memstara dosierujo, enhavante fontkodon, stilon, plurlingvajn vortojn kaj antaŭrigidan enirejon; la konstrufazo subtenas eligon de nua ESM-elmanio sen npm-ependoj, rekte elŝetebla kaj modifigebla, aŭ alportu per enreta URL `import`.

Baze de [oxc-parser](https://www.npmjs.com/package/oxc-parser), en kompila tempo `$i18n` vokiĝoj estas re-skribitaj kiel pozicia subindica lego de lingvopakaĵo; lingva ŝanĝo reŝargas interfacan tekston surloke sen rekargi la paĝon.

Dum dezvolvo, vortoj ŝargas laŭ postulo po komponanto kaj subtenas varmaktualigon; memstara publikigita pakaĵo ŝargas korespondajn lingvojn laŭ postulo po komponanto; tutsita konstruo kombinas laŭ lingvo en enhav-haŝitajn dosierojn, arbitre elŝtoneblajn al objekta deponejo aŭ skribeblajn en lokan dosierujon.

## Instali

Globale instali la komandlinian ilon (necesas antaŭe instali [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Uzado

Kreadi komponanton, lanĉi antaŭrigidejon de montra retejo, duŝtage konstrui memstaran komponantan pakaĵon kaj elŝuti al konsumenta projekto:

```sh
# Kreadi novan komponantan skafoldon
webc new Alert

# Lanĉi antaŭrigidilon de montra retejo kun ĉiuj komponantoj
webc dev

# Lanĉi izolan debugadon por unu komponanto (arbitre enŝalti Lynx-debugfluon)
webc dev Copy --lynx

# Paŝo 1: Konstrui legeblajn, sen npm-ependajn elŝeteblajn komponantojn en dist/dl
webc dl

# Paŝo 2: De dist/dl, konstrui duŝtratan pakaĵon por enreta URL-referencado kaj npm-publikigo en dist/pub
webc pub

# El CDN aŭ loka dosierujo, sen npm elŝuti komponantojn kaj iliajn dependojn en src/ui (sen ŝanĝi package.json)
webc add Copy Toast -o src/ui

# Konstrui tutsitajn produkciajn resursaĵojn kaj enhav-haŝitajn lingvopakaĵojn
webc build --target all
```

Oni ankaŭ rekte importu la duan paŝan konstruan eldonon per enreta URL en la retumilo aŭ frontenda kodo:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Pakaĵa strukturo

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): Komandlinia ilo, kiu integras skafoldon, debugadon, tradukadon, duŝtatan konstruon, sen-npm elŝutaĵojn kaj tutsitajn pakaĵumajn fluaĵojn
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): `$i18n` abstrakta sintaksa arbo-kompililo, import-dependaĵ-skanejo kaj `.nt` lingvopakaĵa kompila kontrolilo
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): Multlingva ŝtata administrado, globala inter-eca buso, inter-fenestra dissendo kaj du-flanka plenumtempa ŝargilo
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): Unuiganta Web kaj [Lynx](https://lynxjs.org/) konstru-konfiguraĵojn, [Rsbuild](https://rsbuild.dev/) kromprogramo kaj montra reteja mezprogramo
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): Retumilaj nativaj nodaj operacioj, stila enmeto, eventa ligo, klipoborda operado kaj virtuala rulumlisto-kojnejo-primumoj
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): Bazita sur Lynx Element PAPI, du-flankaj konsilaj nodaj primumoj kaj ĉefa-fona du-ŝnura ponto
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): Ege simpla pure funkcia reaktiva valoro-kontenero kaj derivita abona primumo

## Komponenta dosierujo

Ĉiu komponanto situas en `ui/<komponenta nomo>/`, mem enhavante ĉiujn plenumtempajn kaj dokumentajn resursaĵojn:

- `_.js`: Ĉefa enirejo de la komponanto, eksportanta montan funkcion `(dom, ...args) => unmount`
- `_.styl`: [Stylus](https://stylus-lang.com/) stilo, skribita sub la komponanta radika klasnomo-ambito, ne interkomponanta `@import`
- `i18n/<lingvo>/_.nt`: Unuŝtata plata ŝlos-vorta vortaro, subtenanta [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) ŝablonan enmetadon
- `i18n/<lingvo>/README.md`: Komponanta priskriba dokumento, kies unua linia titolo uzatas por montra reteja indekso resumo
- `demo/`: Memstara antaŭrigida enirejo, aŭtomate ignorata dum konstruado de memstara elŝuta pakaĵo

## Enhavantaj komponantoj

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): Kontejnera karto kun etikedo kaj plurela priskribo
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): Unu-klaŭsa kopiu-bultono, kun ŝtata indiko kaj aŭtomata reestigo
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): Falanta lingvo-elspecilo
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): Transplatforma proprecoflanka fluta rulumlisto-kojnejo
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): Ŝtata ŝaltanta fasketpanelo
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): Supera leĝa avizo, subtenanta aŭtomatan fermon, vicaŝanĝadon kaj elirejon per Esc-premo

## Traduk-konfiguro

Kiam ekzekutas `webc tran` aŭ kiam `--tran` estas enmetata en la konstru-komandon, tradukas `.nt` vortojn kaj dokumentojn tra [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Ekzemplo de `i18n.nt` en la deponeja radika dosierujo:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Glotaĵo por skaneblaj traduk-dosierujoj
- `from`: Fonta lingva kodo
- `to`: Listo de celaj lingvaj kodoj; se forlasita, tradukas al ĉiuj ĉe-esantaj celaj lingvoj de la ilo

Pri detaloj de la interfaco de ĉiu subpakaĵo kaj la kompleta parametro-listo de komandlinio, vide [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli) dokumentadon.
