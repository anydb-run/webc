# webc

Senkadro-eca funkcia komponanta sistemo kaj konstru-iloĉeno tra Web kaj Lynx.

Ĉiu komponanto estas en memstara dosierujo, enhavante fontkodon, stilon, plurlingvajn vortojn kaj antaŭrigidan enirejon; la konstrufazo subtenas eligon de nua ESM-elmanio sen npm-ependoj, rekte elŝetebla kaj modifigebla, aŭ alportu per enreta URL `import`.

Baze de [oxc-parser](https://www.npmjs.com/package/oxc-parser), en kompila tempo `$i18n` vokiĝoj estas re-skribitaj kiel pozicia subindica lego de lingvopakaĵo; lingva ŝanĝo reŝargas interfacan tekston surloke sen rekargi la paĝon.

Dum dezvolvo, vortoj ŝargas laŭ postulo po komponanto kaj subtenas varmaktualigon; memstara publikigita pakaĵo ŝargas korespondajn lingvojn laŭ postulo po komponanto; tutsita konstruo kombinas laŭ lingvo en enhav-haŝitajn dosierojn, arbitre elŝtoneblajn al objekta deponejo aŭ skribeblajn en lokan dosierujon.

## Disvolvado-gvidilo

- [Procezo de komponanto-disvolvado](./dev.md)：Kvartavola reuzada arkitekturo, ŝablona kreado, logika verkado kaj akcepta procezo
- [Normoj pri stilo kaj senjunta dezajno](./styl.md)：`Lg`/`Bg`/`Btn` bazaj sistemoj, klasnomaj konflikto-preventoj kaj likva-vitra normo
- [Gvidilo pri demonstrilo-verkado kaj depurado](./demo.md)：Sen-backenda antaŭrigardo, varmaj ĝisdatigoj kaj retumila akcepta kontrol-listo
- [Normoj pri kompila-faza multlingveco kaj dokumentado](./i18n.md)：Termina formato, `$i18n` makro, reaktiva ĝisdatigo de dinamikaj datumfontoj kaj traduko
- [Lynx interplatforma depur-gvidilo](./lynx.md)：Mapado de ambaŭplatformaj primitivoj, aŭta CSS-kongrua prilaborado, SSE-varma ŝarĝado kaj komputila/vera-aparata antaŭrigardo

## Instali

Globale instali la komandlinian ilon (necesas antaŭe instali [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Dum disvolvo el la fontkodo de ĉi tiu deponejo, post instalado de dependaĵoj oni povas rapide ekfunkciigi per skriptoj:

```sh
bun i
bun dev
bun test
```

## Uzado

Kreadi komponanton, lanĉi antaŭrigidejon de montra retejo, duŝtage konstrui memstaran komponantan pakaĵon kaj elŝuti al konsumenta projekto:

```sh
# Kreadi novan komponantan skafoldon
webc new Alert

# Lanĉu antaŭrigardon de la tuta komponanto-prezenta retejo (per retumilo: http://127.0.0.1:3000)
webc dev

# Lanĉu izolitan depuradon de unuopa komponanto (per retumilo: http://127.0.0.1:3000)
webc dev Copy

# Lanĉu realtempan konstruadon kaj depuradon por Web kaj Lynx
webc dev Copy --lynx

# Samtempe malfermu la komputilan Lynxtron-fenestron kaj aktivigu varman ŝarĝadon
webc dev Copy --desktop

# Konstruu kaj loke antaŭrigardu sendependan statikan prezentan retejon
webc site --preview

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

## Lynx-antaŭrigardo kaj depurado

Post rulado de `webc dev <komponantonomo> --lynx`, la terminalo samtempe lanĉos la Web-disvolvadan servon kaj la Lynx-bundlan servon:

- `http://127.0.0.1:3000` estas la Web-antaŭrigarda paĝo de tiu komponanto; oni povas ĝin rekte malfermi en retumilo por kompari stilojn kaj interagojn.
- `http://127.0.0.1:3001/main.lynx.bundle` estas binara produkto ekskluzive por la nacia rendera motoro de Lynx; ordinara retumila aliro rekte elŝutos la dosieron, kaj ĝin devas ŝarĝi Lynx-kontejnero por antaŭrigardo:
  - Komputila Lynxtron (subtenas aŭtomatan ĝisdatigon per la SSE-kanalo `/_webc_reload`; la gastiganta enira punkto troviĝas en [main.js](../../desktop/lynxtron/main.js)):
    - Unue instalu la komputilajn gastigajn dependaĵojn: `cd desktop/lynxtron && bun i @lynx-js/lynxtron`
    - Poste rekte rulu `webc dev Copy --desktop` (aŭ en la deponejo `bun dev Copy --desktop`) por aŭtomate malfermi la komputilan fenestron
    - Se la `--lynx`-servo jam funkcias, oni ankaŭ povas mane lanĉi kaj konekti: `WEBC_LYNX_URL=http://127.0.0.1:3001/main.lynx.bundle desktop/lynxtron/node_modules/.bin/lynxtron desktop/lynxtron`
  - Lynx Explorer sur poŝtelefono aŭ emulilo: malfermu la lokaĵan retadreson `http://<lokaĵa_IP>:3001/main.lynx.bundle` kunprezentitan en la terminalo (sur vera aparato `127.0.0.1` ne uzeblas), aŭ generu QR-kodon el la lokaĵa retadreso por skana antaŭrigardo.
- Kiam oni konstruas al la celo `lynx`, la ilaro dinamike ŝarĝas adaptiĝilojn laŭ la celo, aŭtomate disvolvas la mallongigon `inset` al kvarflanka poziciigo kaj forigas `-webkit-*`, progresajn Web-atributojn kaj la selektorojn `:focus-within` / `::-webkit-*`, kiujn Lynx ne subtenas, por atingi nulavertan pakadon; detaloj en [Lynx interplatforma depur-gvidilo](./lynx.md).

## Pakaĵa strukturo

- [@webc.site/cli](../../pkg/cli/): Komandlinia ilo, integranta ŝablonaron, depuradon, tradukadon, duŝtupan konstruadon, nulajn npm-elŝutojn kaj tutretejan pakadon
- [@webc.site/compile](../../pkg/compile/): Kompililo de abstrakta sintaksa arbo por `$i18n`, skanilo de importitaj dependaĵoj kaj kompila kontrolilo por `.nt` lingvopakaĵoj
- [@webc.site/i18n](../../pkg/i18n/): Plurlingva statadministrado, tutmonda interinstanca buso, transpaĝa dissendado kaj interplatforma ekzeka-ŝarĝilo
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/)-kromprogramo por unuigo de konstruaj agordoj de Web kaj [Lynx](https://lynxjs.org/), dinamika ŝarĝado de adaptiĝiloj laŭ celo, Lynx-CSS-kongrua prilaborilo kaj prezentan-retejan mezosofton
- [@webc.site/web](../../pkg/web/): Retumilaj nodo-primitivoj bazitaj sur `classList`, naciaj `<button>`, `AbortController` kaj pasivaj aŭskultiloj; krome buferujo kaj virtualaj skrolbendoj
- [@webc.site/lynx](../../pkg/lynx/): Interplatforme alĝustigitaj nodo-primitivoj bazitaj sur Lynx Element PAPI (inkluzive de ambaŭplatforma statklasa mapado) kaj duflanka ponto inter la ĉefa fronta kaj fona gisto

## Komponenta dosierujo

- `ui/<modulonomo>/`: Ĉiuj sendepende referencindaj kaj elŝuteblaj unuarangaj moduloj estas unuece metitaj sub [ui/](../../ui/):
  - Puraj JS-iloj (malgrandkampa kamelkaza nomado, ekz. [key](../../ui/key/), [outTap](../../ui/outTap/), [route](../../ui/route/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [store](../../ui/store/)): enhavas nur `_.js` kaj `i18n/<lingvo>/README.md`, sen `_.styl` aŭ `demo/`; oni povas rekte en la prezentan retejon vidi la instalmanieron kaj dokumentadon
  - Bazaj stiloj (`Lg`, `Bg`, `Btn`): `_.js` importas nur sian propran `_.styl` kaj la dependajn bazajn stilojn, sen dependi de `@webc.site/web`
  - Interagaj kaj aranĝaj komponantoj (grandkampa kamelkaza nomado): enhavas `_.js`, `_.styl`, `i18n/<lingvo>/README.md` kaj `demo/`; eksportas puran funkcian montan interfason `(dom, ...args) => unmount`
  - `i18n/<lingvo>/_.nt`: Unuŝtata plata ŝlos-vorta vortaro, subtenanta [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) ŝablonan enmetadon
  - `demo/`: Sendependa antaŭrigarda eniro, aŭtomate ignorata dum konstruado de sendependaj elŝuteblaj pakoj; puraj JS-moduloj ne provizas demonstrilojn
- `site/`: Kunmetanta tavolo de la komponanta prezentan retejon, vidu [site/](../../site/); ĝi tenas nur rutadon, datumalprenon por `/ls` kaj `/doc` kaj paĝajn skeletojn; ĉiuj ĝeneralaj interagoj kaj statoj reuziĝas el `ui/`

## Enhavantaj komponantoj

### Bazaj stiloj

- [Bg](../../ui/Bg/): Senjunta silka mola-luma kanvasfundo
- [Btn](../../ui/Btn/): Unuigita likva-vitra butonsistemo
- [Lg](../../ui/Lg/): Bazaj likva-vitraj materialoj kaj dezajn-tokenoj

### Interagaj komponantoj

- [Back](../../ui/Back/): Ronda neŝova-vitra reirbutono
- [Box](../../ui/Box/): Modala elŝova fenestro (subtenas maskon, fermobutonon kaj fermadon per Esc)
- [Card](../../ui/Card/): Senjuntaj neŝovvitraj kartoj kaj listoj
- [Copy](../../ui/Copy/): Butona komponanto kun kopii-ikono per unu klako (kun burbulita indiko kaj aŭtomata restarigo)
- [I18n](../../ui/I18n/): Multlingva ŝanĝobutono kaj elekta elŝova fenestro per virtuala skrolado
- [Nav](../../ui/Nav/): Travidebla flosanta suprenalfiksa navigila bendo
- [Pop](../../ui/Pop/): Malpeza vitreca flosanta burbula indikkomponanto
- [Scroll](../../ui/Scroll/): Malpeza interplatforma kontejnero kun supermetitaj virtualaj skrolbendoj
- [Search](../../ui/Search/): Tutmonda komandpanela serĉkomponanto (subtenas lingvan ŝanĝon sen refreŝigo)
- [Select](../../ui/Select/): Likva-vitra malsuprenfalanta elektilo (subtenas dinamikajn ĝisdatigojn de opcioj)
- [Tab](../../ui/Tab/): Paĝfolia ŝaltkomponanto (subtenas senjuntajn konkavajn angulojn kaj daŭrigan konservadon)
- [Toast](../../ui/Toast/): Stakita malpeza mesaĝ-indikbendo (subtenas normalan kaj eraran statojn)

### Enhava aranĝo

- [Code](../../ui/Code/): Hela kolora kodmontra kontejnero kun unuklaka kopio
- [H1](../../ui/H1/): Centrita metalglita gradienta titola kapo
- [Md](../../ui/Md/): Malpeza sekura Markdown-kaŝkomponanto
- [O](../../ui/O/): Blua ringa sekcia subtitolo

### Puraj JS-iloj

- [key](../../ui/key/): Determino de klavara eniga stato kaj alirebla aktivigo
- [outTap](../../ui/outTap/): Aŭskultado de eksteraj klakoj al elemento
- [route](../../ui/route/): Malpeza History API-unupaĝa rutadilo
- [rx](../../ui/rx/): Minimumisma reaktiva valorujo kaj derivita abonado
- [scrollHide](../../ui/scrollHide/): Kaŝado dum malsuprenskrolado, montrado dum suprenskrolado
- [store](../../ui/store/): Loka daŭriga ŝlosil-valora legado kaj skribo

## Testado kaj verifiko

En la radika direktorio de la deponejo, rulo de `bun test` ekzekutas la tutan testaron, kovrante:

- `$i18n`-reverŝado dum kompilado, dependaĵa skanado kaj `.nt`-kontrolado
- Web- kaj Lynx-interplatforma senkapa komponanta ekzeka medio (inkluzive de interflangan lingvan ŝanĝon kaj statklasan daŭrigan konservadon)
- Kontrolpordo por nulaverta pakado de `main.lynx.bundle` por ĉiuj `ui/`-komponantoj sub Lynx
- Duŝtupa distribuenda konstruado (`dl` -> `pub` -> `add`), CLI-procezo kaj konstruado de sendependa statika prezentan retejon

## Traduk-konfiguro

Kiam ekzekutas `webc tran` aŭ kiam `--tran` estas enmetata en la konstru-komandon, tradukas `.nt` vortojn kaj dokumentojn tra [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Ekzemplo en [i18n.nt](../../i18n.nt) ĉe la deponeja radiko:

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

Por interfaĉaj priskriboj de ĉiu subpakaĵo kaj la kompleta listo de komandliniaj parametroj, vidu [CLI-dokumentadon](../../pkg/cli/i18n/zh/README.md).
