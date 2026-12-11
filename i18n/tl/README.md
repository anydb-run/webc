# webc

Isang minimalist na walang framework na functional na sistema ng mga Web component kasama ang build toolchain.

Bawat component ay nakalagay sa sariling directory na naglalaman ng source code, mga style, mga entry para sa maraming wika, at access para sa preview; sa yugto ng pag-build, sinusuportahan ang pag-output ng native na ESM na produkto na walang npm dependency, na maaaring direktang i-download at baguhin o i-`import` gamit ang online URL.

Batay sa [oxc-parser](https://www.npmjs.com/package/oxc-parser), inusad sa panahon ng compilation ang mga tawag sa `$i18n` para maging pag-access sa language pack gamit ang positional index; kapag nagpalit ng wika, agad na nagre-refresh ang teksto sa interface nang hindi kailangang i-reload ang pahina.

Sa panahon ng development, karga nang on-demand ang mga entry ayon sa component at sinusuportahan ang hot update; ang mga hiwalay na release package at component demo ay kumakarga rin nang on-demand ng kaukulang language pack; ang pangunahing teksto ng buong site ay pinagsasama ayon sa wika at ginagawang mga file ng content hash, na maaaring i-upload sa object storage o isulat sa lokal na directory.

## Gabay sa Development

- [Proseso ng Pag-develop ng Component](./dev.md): apat-antas na arkitektura para sa paggamit muli, paggawa gamit ang scaffolding, pagsulat ng logic, at proseso ng pagtanggap
- [Mga Panuntunan sa Style at Seamless Design](./styl.md): pangunahing sistema ng `Lg`/`Bg`/`Btn`, pag-iwas sa conflict ng class name, at panuntunan para sa liquid glass
- [Gabay sa Pagsulat at Pag-debug ng Demo](./demo.md): preview nang walang backend, on-demand na maraming wika, hot update, at checklist para sa acceptance sa browser
- [Mga Panuntunan sa Multilingualism at Dokumentasyon sa Panahon ng Compilation](./i18n.md): format ng mga entry, macro na `$i18n`, reactive na pag-refresh mula sa dynamic na data source, at pagsasalin

## Pag-install

I-install ang command-line tool nang global (kailangan munang i-install ang [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Kapag nagde-develop gamit ang source code sa repository na ito, maaaring patakbuhin nang mabilis gamit ang script pagkatapos i-install ang mga dependency:

```sh
bun i
bun dev
bun test
```

## Paggamit

Gumawa ng component, simulan ang preview ng showcase site, at i-build ang isang hiwalay na component package sa dalawang hakbang para ma-download sa consumer project:

```sh
# Gumawa ng bagong scaffolding para sa component
webc new Alert

# Simulan ang preview ng showcase para sa lahat ng component (bisitahin ang http://127.0.0.1:3000 sa browser)
webc dev

# Simulan ang isolated debugging para sa isang component (bisitahin ang http://127.0.0.1:3000 sa browser)
webc dev Copy

# I-build at i-preview nang lokal ang isang hiwalay na static showcase site (HTML + Islands + lazy-loaded language pack para sa demo)
webc site --preview

# Unang hakbang: I-build ang readable, zero-npm-dependency, downloadable na component sa dist/dl
webc dl

# Ikalawang hakbang: Mula sa dist/dl, i-build ang dalawang-antas na package para sa online URL reference at npm release sa dist/pub
webc pub

# I-download ang component at mga dependency nito mula sa CDN o lokal na directory nang walang npm sa src/ui (hindi binabago ang package.json)
webc add Copy Toast -o src/ui
```

Maaari ring direktang i-import sa browser o sa front-end code gamit ang online URL ang produkto mula sa ikalawang hakbang ng build (ang mga component na purong style ay ini-import para lamang sa side effect):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Istraktura ng Package

- [@webc.site/cli](../../pkg/cli/): command-line tool na nagsasama ng scaffolding, debugging, pagsasalin, two-step build, zero-npm download, at proseso ng pag-package para sa static site
- [@webc.site/compile](../../pkg/compile/): compiler para sa abstract syntax tree ng `$i18n`, scanner ng mga imported dependency, at validator para sa compilation ng `.nt` language pack
- [@webc.site/i18n](../../pkg/i18n/): pamamahala ng estado para sa maraming wika, global na cross-instance bus, broadcast sa pagitan ng mga tab, at on-demand loader sa runtime
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/) plugin na nagsasama ng Stylus validation, public bootstrap generator, at conversion para sa `$i18n` compilation
- [@webc.site/site](../../pkg/site/): static site at demo sub-package engine na batay sa Pug at zero-regex Markdown (kasama ang sitemap, RSS, RealFavicon, at timeline ng kasaysayan)

## Directory ng mga Component

- `ui/<pangalan ng module>/`: ang lahat ng first-class module na maaaring i-reference at i-download nang hiwalay ay nakalagay nang direkta sa ilalim ng [ui/](../../ui/):
  - Mga purong JS tool (small-camelCase naming, hal. [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/), atbp.): sa default, `_.js` at `i18n/<language>/README.md` lamang ang kasama (ang mga module na nangangailangan ng interactive na pagsubok, hal. `dom`, ay maaari ring may kasamang `demo/`), walang `_.styl`
  - Mga basic style component (`style` class, PascalCase naming): `_.styl` at `_.js` na side-effect entry point na walang anumang JS export lamang ang kasama (nag-i-import ng sariling style at mga dependent na basic style); direktang i-refer gamit ang `import 'https://.../Load.js'`
  - Mga interactive at layout component (`ui` class, PascalCase naming): kinabibilangan ng `_.js`, `_.styl`, `i18n/<language>/README.md`, at `demo/`; nag-e-export ng interface para sa pag-mount ng mga pure function
  - `i18n/<wika>/_.nt`: isang patag na key-value entry na sumusuporta sa template interpolation ng [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/`: hiwalay na access para sa preview at mga entry na `demo/i18n/<wika>/_.nt` para lamang sa demo; awtomatikong inihihiwalay kapag nagba-build ng `dl`/`pub` component package at language pack para sa pangunahing site, at hindi isinasama sa homepage
- `site/`: layer para sa pagbuo ng showcase site, tingnan ang [site/](../../site/); binubuo ang buong skeleton at interactive island ng site gamit ang [site.nt](../../site/site.nt) at mga Pug template

## Mga Built-in na Component

### Pangunahing Style

- [Badge](../../ui/Badge/): label na badge na liquid glass
- [Bg](../../ui/Bg/): seamless na silk-like na background canvas na may malambot na liwanag
- [Btn](../../ui/Btn/): pinag-isang sistema ng button na liquid glass
- [DocGrid](../../ui/DocGrid/): two-column at three-column na document grid layout style
- [Lg](../../ui/Lg/): pangunahing materyales at design token para sa liquid glass
- [Load](../../ui/Load/): purong CSS na circular loading animation at placeholder container

### Mga Component para sa Interaksyon

- [Back](../../ui/Back/): bilog na frosted glass na back button
- [Box](../../ui/Box/): modal pop-up (sumusuporta sa overlay, close button, at pagsara gamit ang Esc)
- [Captcha](../../ui/Captcha/): binary visual interactive captcha at popup flow na walang dependency
- [Card](../../ui/Card/): seamless na frosted glass card at listahan
- [CmdTab](../../ui/CmdTab/): container para sa pagpapalit ng tab sa pagitan ng command line at installation source
- [Copy](../../ui/Copy/): one-click na icon button component para sa pag-copy (may tooltip at auto-reset)
- [I18n](../../ui/I18n/): multilingual switch button at virtual-scroll selection popup
- [Input](../../ui/Input/): floating-label na liquid-glass input box (suportado ang RTL at error state)
- [Menu](../../ui/Menu/): frosted-glass na sidebar navigation menu
- [Nav](../../ui/Nav/): transparent na floating at sticky navigation bar
- [NavMenu](../../ui/NavMenu/): responsive na top navigation bar at mobile drawer menu
- [Pop](../../ui/Pop/): magaan na glass-style na floating bubble tooltip component
- [Scroll](../../ui/Scroll/): magaan na virtual overlay scrollbar container
- [Search](../../ui/Search/): global command palette search component (suportado ang language switching na may walang-refresh na update)
- [Select](../../ui/Select/): liquid-glass na dropdown selector (suportado ang dynamic refresh ng mga option)
- [Side](../../ui/Side/): slide-out na frosted-glass drawer panel mula kaliwa't kanan
- [Tab](../../ui/Tab/): tab-switching component (suportado ang seamless concave corner, pag-update ng tab, at persistence)
- [Timeline](../../ui/Timeline/): year-grouped na blog timeline sidebar at mobile drawer
- [Toast](../../ui/Toast/): stacked na magaan na message toast bar (suportado ang normal at error state)
- [Toc](../../ui/Toc/): floating na table of contents panel na nagha-highlight habang nag-i-scroll ang main content

### Layout ng Content

- [Code](../../ui/Code/): light-themed na code display container at one-click na pag-copy
- [H1](../../ui/H1/): centered na metal-gradient na heading
- [Md](../../ui/Md/): magaan at ligtas na Markdown rendering component (may copy button sa hydrated code block)
- [O](../../ui/O/): asul na bilog na ring section subheading

### Mga Pure JS Tool

- [key](../../ui/key/): keyboard input state detection at accessibility trigger
- [lazyMount](../../ui/lazyMount/): cross-viewport lazy mounting para sa high-overhead na demo o module
- [link](../../ui/link/): same-origin link interception at `_blank` marker para sa mga external na link
- [markdown](../../ui/markdown/): zero-regex state machine Markdown parser at security filter
- [math](../../ui/math/): on-demand na zero-regex TeX-to-MathML compiler
- [outTap](../../ui/outTap/): click-outside element listener
- [pjax](../../ui/pjax/): zero full-page-refresh na smooth switcher para sa main content area
- [rx](../../ui/rx/): minimal na reactive value container at derived subscription
- [scrollHide](../../ui/scrollHide/): itinatago pag-scroll pababa, ipinapakita pag-scroll pataas
- [scrollSpy](../../ui/scrollSpy/): scroll tracking para sa posisyon ng mga heading sa dokumento
- [store](../../ui/store/): local na persistent key-value read/write

## Pagsusubok at Pagpapatunay

Patakbuhin ang `bun test` sa root directory ng repository para patakbuhin ang buong test suite, na sumasaklaw:

- `$i18n` compile-time rewrite, dependency scan, `demo/` entry boundary isolation, at `.nt` validation
- headless component runtime, zero-regex Markdown/MathML parser, at real-time na multilingual switching
- two-step distribution build (`dl` -> `pub` -> `add`), CLI process, at standalone static demo site build

## Konfigurasyon ng Pagsasalin

Kapag pinatakbo ang `webc tran` o ipinasa ang `--tran` sa build command, isasalin ang mga `.nt` entry at dokumento gamit ang [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Halimbawa ng [i18n.nt](../../i18n.nt) sa root directory ng repository:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`: wildcard para sa directory na i-scan para sa pagsasalin
- `from`: source language code
- `to`: listahan ng target language code; kung naiwasan, isasalin sa lahat ng built-in na target language ng tool

Para sa detalyadong interface ng bawat subpackage at kumpletong listahan ng command-line parameters, tingnan ang [CLI documentation](../../pkg/cli/i18n/zh/README.md).
