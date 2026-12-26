# webc

Minimumista senkadro funkciuma Web-komponentaro kun konstru-ilarĉeno.

Ĉiu komponanto metas sian fontkodon, stilojn, plurlingvajn voĉojn kaj antaŭvidean eniron en sendependa dosieraro; la konstru-fazo subtenas produktadon de natuvaj ESM-eldonaĵoj kun nulaj npm-dependecoj, rekte elŝevebla kaj modificebla aŭ per reta URL `import`.

Surbaze de [oxc-parser](https://www.npmjs.com/package/oxc-parser) oni rekonstruas la `$i18n`-vokojn dum kompilado: dum disvolvo oni prenas terminojn laŭ ŝlosilnomoj, dum publikigo laŭ vektoraj indeksoj; ĉe lingvolŝanĝo la interfacaj tekstoj refreŝiĝas surloke sen paĝarelado.

Dum la disvolva fazo voĉoj ŝargas laŭ postulo por ĉiu komponanto kun subteno de varmaj ĝisdatigoj; sendependaj publikaj pakoj kaj komponanta demonstrado laŭ postulo neŝargas laŭ komponanto laŭpostule korrespondajn lingvapakojn; la ĉefa teksto de la tuta retejo kunfandiĝas laŭ lingvo en enhav-hash-dosierojn, kun opcio superrigi al objekta stoko aŭ skribi en lokan dosieraron.

## Disvolva gvidilo

- [Procezo de komponanta disvolvo](./dev.md): kvar-kamisa reuzarĥitekturo, ŝablonkreado, logika verkado kaj akcepta procezo
- [Stila kaj seama desegna normo](./styl.md): `Lg`/`Bg`/`Btn` baza sistemo, klasnomaj senkonfliktoj kaj likvida glasa normo
- [Demonstrada redakto kaj senpintila gvidilo](./demo.md): sen backenda antaŭvido, laŭpostula plurlingveco, varma ĝisdatigo kaj retuma akcepta listo
- [Kompilada-faza plurlingveco kaj dokumenta normo](./i18n.md): voĉa formato, `$i18n`-makro, respondema refreŝo de dinamikaj datasursoj kaj traduko

## Instalo

Globala instalo de komandlinia ilaro (devas antaŭe instali [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Kiam disvolvi en la fonta kodo de ĉi tiu depozito, post la instalo de dependecoj rapide eksekubebla per skriptoj:

```sh
bun i
bun dev
bun test
```

## Uzo

Kre komponanton, lanĉi la montra stacion antaŭvidon, du-paŝe konstrui sendependan komponantan pakaĵon kaj elŝeti ĝin al la konsumanta projekto:

```sh
# Kre novan komponantan ŝablonon
webc new Alert

# Lanĉi antaŭvidon de la tuta komponanta montra stacio (retumilo al http://127.0.0.1:3000)
webc dev

# Lanĉi izolitan senpintilon de unu komponanto (retumilo al http://127.0.0.1:3000)
webc dev Copy

# Konstruktu kaj loka antaŭvidu sendependan statan montra stacion (HTML + Insuloj + demonstrada neŝargata lingvapakaĵo)
webc site --preview

# Unua paŝo: konstrui legeblajn, nulaj npm-dependecajn elŝevajn komponantojn en dist/dl
webc dl

# Dua paŝo: el dist/dl konstrui duĉikan pakaĵon por reta URL-rifero kaj npm-publikigo en dist/pub
webc pub

# Elŝutu la komponentojn kaj iliajn dependaĵojn de CDN aŭ loka dosierujo al ext/webc, sen npm (ne ŝanĝante package.json)
webc add Copy Toast
```

Ankaŭ rekte en la retumilo aŭ frontkodaĵo, oni povas importi la produkton de la dua konstruŝtupo per reta URL (nur-stilaj komponantoj estas importataj nur kiel flankefekto):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Pakstrukturo

- [@webc.site/3d](../../pkg/3d/): WGSL-ŝadtila kompaktigilo, Rspack-ŝargilo kaj bazila ilo por WebGPU-validado, detale en [tridimensia dokumentaro](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): komandlinia ilo, kunigitaj ŝablono, senpintilo, traduko, du-paŝa konstruo, nulaj npm-eltenebleco kaj statika stacia pakprocezo
- [@webc.site/compile](../../pkg/compile/): `$i18n` abstrakta sintaksa arbara kompililo, enportaj dependecaj skanilo kaj `.nt` lingvapakaj kompilaj validiloj
- [@webc.site/pugc](../../pkg/pugc/): Pug-Ŝablona Kompililo, generanta renderman funkciojn por servera HTML kaj modulon por kreskiga DOM ĉe la retumilo
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/)-a kromaĵo kunigitaj Stylus-validilo, komuna boot-generilo kaj `$i18n` kompila transformo
- [@webc.site/site](../../pkg/site/): motoro por statikaj retejoj kaj demonstraj subpakoj surbaze de Pug kaj Markdown; vidu [interfaco de reteja konstruado](../../pkg/site/i18n/zh/README.md) por detaloj

## Komponenta katalogo

- `ui/<modulnomo>/`: ĉiuj sendependaj citaj kaj elŝevaj unuarangaj moduloj unue neŭtraligitaj en [ui/](../../ui/):
  - Puraj JS-iloj (en kamelnotacia nomado, ekz. [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) ktp.): defaŭlte enhavas nur `_.js` kaj `i18n/<lingvo>/README.md` (moduloj kiuj bezonas interagan provon, kiel `dom`, povas ankaŭ inkluzivi `demo/`); ne estas `_.styl`
  - Bazstilaj komponantoj (klaso `style`, granda kameloforma nomado): enhavas nur `_.styl` kaj flankefektan enirpunkton `_.js` sen ajna JS-eksporto (importas sian propran stilon kaj la bazajn stilojn de la dependaĵoj), rekte referencata per `import 'https://.../Load.js'`
  - Interagaj kaj aranĝaj komponantoj (klaso `ui`, granda kameloforma nomado): enhavas `_.js`, `_.styl`, `i18n/<lingvo>/README.md` kaj `demo/`, eksportas interfacojn por montado de puraj funkcioj
  - `i18n/<lingvo>/_.nt`: unuetaĝa neŭtraligita ŝlosvalora voĉoj, subtenante [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) ŝablonan interpoladon
  - `demo/`: sendependa antaŭvidea eniro kaj demonstrada ekzcesa `demo/i18n/<lingvo>/_.nt` voĉoj, aŭtomate izolitaj dum la konstruo de `dl`/`pub` komponantaj pakaĵoj kaj ĉefretaj lingvapakoj, ne enpakigitaj en la ĉefpaĝon
- `site/`: komponanta monstra stacia aranĝa tavolo, vidu [site/](../../site/), bazita sur [site.nt](../../site/site.nt) kaj Pug-ŝablonoj por aranĝi la tutan retan skeleton kaj interagajn insulojn

## Enkonstruitaj komponantoj

### Bazaj stiloj

- [Badge](../../ui/Badge/): likvida glasa insigna etikedo
- [Bg](../../ui/Bg/): seama kaj sojka mallaŭta lumo kanvasa fono
- [Btn](../../ui/Btn/): likvida glasa unuiga butona sistemo
- [DocGrid](../../ui/DocGrid/) : du- kaj tri-kolona dokumenta grida aranĝstilo
- [Hero](../../ui/Hero/): Adapta aranĝ-stilo por la unua ekrano de la ĉefpaĝo
- [Lg](../../ui/Lg/): likvida glasa baza materialo kaj dizajna tokenoj
- [Load](../../ui/Load/): pura CSS-cirkla ŝarĝa animacio kaj rezervloka ujo

### Interagaj komponantoj

- [Bar](../../ui/Bar/) supra ŝarĝa progresobendo kun prokrastita montrado
- [Back](../../ui/Back/): ronda nebula glasa revena butono
- [Box](../../ui/Box/): modala poplita fenestro (subtenas maskon, fermilan butonon kaj Esc-fermon)
- [BoxMd](../../ui/BoxMd/) montras plurlingvajn Markdown-dokumentojn en ŝprucfenestro
- [Auth](../../ui/Auth/) administras plurkontajn sidperiodojn kaj laŭbezone integrigas retpoŝtan, poŝtelefonan, triapartan ensaluton, registriĝon kaj pasvortrestarigon
- Per retrovoko aliri konfirmkodon, subtenante enmeton, pop-v-fenestron kaj senretan demonstradon
- Per binara HTTP aliri konfirmkodon, kun akompana ekzemplo de Bun- servaflanko
- [Card](../../ui/Card/): seama matita glasa karto kaj listo
- [CmdTab](../../ui/CmdTab/) : ujo por ŝanĝi paĝetilojn inter komandlinio kaj instala fonto
- [Copy](../../ui/Copy/) : unuklaka kopila ikona butona komponanto (kun bulbopromesa indiko kaj aŭtomata restarigo)
- [Http404](../../ui/Http404/) provizas interageblan 404-paĝon kaj reenirajn ligilojn
- [I18n](../../ui/I18n/) : plurlingva ŝanĝbutono kaj popap por elekto per virtuala rulado
- [Input](../../ui/Input/) : fluktanta etikedo likviglasa eniga kampo (subtenas RTL kaj eraran staton)
- [InputCode](../../ui/InputCode/) sendas konfirmkodojn kaj administras la resendan restatempnombrilon laŭ konto
- [InputPassword](../../ui/InputPassword/) pasvorta eniga kaso, kies videbleco estas ŝaltebla
- [Menu](../../ui/Menu/) : matvitra flankbenda naviga menuo
- [Nav](../../ui/Nav/) : travidebla flosanta fiksita supera naviga bendo
- [NavMenu](../../ui/NavMenu/) : respondeca supra naviga bendo kaj ĉesiga menuo por poŝtelefonaj ekranoj
- [LinkMenu](../../ui/LinkMenu/) Suprabara menuo de eksteraj ligiloj, subtenanta platformajn ikonojn kaj rektan aliron per unuopa ligilo
- [Pop](../../ui/Pop/) : malpeza vitrostata flosanta bulbopromesa indika komponanto
- [Scroll](../../ui/Scroll/) : malpeza ujo kun virtuala supermetita rulumilo
- [Search](../../ui/Search/) : ĝenerala komandpanela serĉkomponanto (subtenas lingvan ŝanĝon sen refreŝigo)
- [DropMenu](../../ui/DropMenu/) malfermas agojn per triangula butono kaj subtenas klavaran navigadon kaj ruluman ujon
- [DropChoice](../../ui/DropChoice/) Unuopa falmenuo, kiu indikas la aktualan opcion per maldekstra sago
- [DropGrid](../../ui/DropGrid/) Ikonmenuo kun aŭtomata ordigo, etendita per triangula butono
- [DropBar](../../ui/DropBar/) Kolektas en menuon tiujn ikonbutonojn, kiuj ne kongruas laŭ la viclargo
- [Select](../../ui/Select/) : likviglasa falmenua elektilo (subtenas dinamikan ĝisdatigon de opcioj)
- [Side](../../ui/Side/) : maldekstran kaj dekstran glitante eliriĝanta matvitra ĉesiga panelo
- [Tab](../../ui/Tab/) : paĝetila ŝanĝkomponanto (subtenas senŝvabajn konkavajn angulojn, ĝisdatigon de paĝetiloj kaj konservadon)
- [TagFilter](../../ui/TagFilter/) Filtras tempoliniajn kartojn laŭ etikedoj
- [Timeline](../../ui/Timeline/) : jargrupoita bloga tempolinia flankbendo kaj ĉesiga menuo por poŝtelefonaj ekranoj
- [Toast](../../ui/Toast/) : stakita malpeza mesaĝa indikbendo (subtenas normalan kaj eraran statojn)
- [Toc](../../ui/Toc/) : flosanta enhavtabelo, kiu kunrulas kun la ĉefa teksto kaj emfazas la aktalan sekcion

### Enhava aranĝo

- [Code](../../ui/Code/) : hela koda montrujo kaj unuklaka kopio
- [H1](../../ui/H1/) : centrita metala gradita titola kapo
- [Md](../../ui/Md/) : malpeza sekura Markdown-renderiga komponanto (kun hidrata kodbloka kopibutono)
- [O](../../ui/O/) : blua ringa sekcia subtitolo

### Tridimensiaj havaĵoj

- [Logo3d](../../ui/Logo3d/): Tridimensia emblemo por la ĉefpaĝo de la oficiala retejo, kun oblikva eniro, respronga sursurado kaj alklaka reludo
- [Stage3d](../../ui/Stage3d/): Kontejnero por interŝalti inter tridimensia kanvaso kaj statika rezerva bildo
- [Text3d](../../ui/Text3d/): Plurlingva rendado de tridimensia teksto
- [TextReveal](../../ui/TextReveal/): Animacio de apero laŭ karakteroj kaj laŭ vortoj
- [Word3d](../../ui/Word3d/): Tridimensia vortmarko sinkrona kun piktogramo

### Pura JS-ilaro

- [$i18n](../../ui/$i18n/) Ŝargas lingvopakaĵojn, ŝanĝas la lingvon kaj abonas ŝanĝojn de terminoj; por detaloj, vidu [multlingvan rultempon](../../ui/$i18n/i18n/zh/README.md).

- [dom](../../ui/dom/) Reuzas nodojn, eventojn kaj malmontrigajn funkciojn
- [ease](../../ui/ease/): Animacia progreso, interpolado kaj ekleofunkcioj
- [key](../../ui/key/) : klavara eniga stato determinado kaj alirebla aktivigo
- [lazyMount](../../ui/lazyMount/) : intersekca rigarda malfrua montado de altkostaj demonstraĵoj aŭ moduloj
- [link](../../ui/link/) : samdomana ligila interkaptado kaj ekstera ligila `_blank`-markado
- [markdown](../../ui/markdown/) : senreĝulaŭma ŝtatemacia Markdown-parsilo kaj sekura filtrilo
- [math](../../ui/math/) : laŭbezona ŝargata senreĝulaŭma TeX-al-MathML-kompililo
- [net](../../ui/net/)：Agordas la antaŭmetaĵon de la reteja API, transferajn funkciojn kaj revenvokojn por HTTP-eraroj
- [outTap](../../ui/outTap/) : aŭskultado de klako ekster la elemento
- [router](../../ui/router/) Traktas klientan rutadon, paĝŝargadon kaj ŝanĝadon de vidaĵoj
- [rx](../../ui/rx/) : minimalisma respondeca valorujo kaj derivitaj abonoj
- [scrollHide](../../ui/scrollHide/) : kaŝi ĉe rulado malsupren, montri ĉe rulado supren
- [scrollSpy](../../ui/scrollSpy/) : rula aŭskultado de pozicioj de dokumentaj titoloj
- [store](../../ui/store/) : loka daŭra lego kaj skribo de ŝlosil-valoroj
- [textFit](../../ui/textFit/): Mezurado per ekster-ekrana kanvaso kaj memadaptiva teksgrandeco per dinamika programado
- [textSegment](../../ui/textSegment/): Divido de teksto laŭ vortoj kaj grafoj
- [wgpu](../../ui/wgpu/): Leĝeraj WebGPU-ekzejaj primumoj kaj komunaj ŝadtilaj fragmentoj

## Testado kaj verifo

En la radika katalogo de la deponejo, plenumu `bun test` por ruli la tutan testaron, kiu kovras:

- Kompila reskribo de `$i18n`, skanado de dependaĵoj, interlima izolado de terminoj en `demo/` kaj kontrolo de `.nt`
- Sennaĝa komponanta rula tempo, senreĝulaŭmaj Markdown-/MathML-parsiloj kaj realtema plurlingva ŝanĝo
- Duŝtapa distribuada konstruado (`dl` -> `pub` -> `add`), CLI-procezo kaj sendependa statika prezenta reteja konstruado

## Tradukagordo

Kiam oni plenumas `webc tran` aŭ transdonas `--tran` en la konstruokomando, oni tradukas `.nt`-terminojn kaj dokumentojn per [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Egzemplo de [i18n.nt](../../i18n.nt) en la radika katalogo de la deponejo:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir` : ĝenerala signo por la katalogo, kiu devas esti skanita por tradukado
- `from` : kodo de la fonta lingvo
- `to` : listo de kodoj de la celaj lingvoj; se preterlasita, oni tradukas al ĉiuj celaj lingvoj enkonstruitaj en la ilon

Por detala priskribo de la interfaĉoj de ĉiu subpaketo kaj la plena listo de komandliniaj parametroj, vidu la [CLI-dokumentaron](../../pkg/cli/i18n/zh/README.md).
