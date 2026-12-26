# webc

Isang minimalist na walang framework na functional na sistema ng mga Web component kasama ang build toolchain.

Bawat component ay nakalagay sa sariling directory na naglalaman ng source code, mga style, mga entry para sa maraming wika, at access para sa preview; sa yugto ng pag-build, sinusuportahan ang pag-output ng native na ESM na produkto na walang npm dependency, na maaaring direktang i-download at baguhin o i-`import` gamit ang online URL.

Batay sa [oxc-parser](https://www.npmjs.com/package/oxc-parser), pinapa-rewrite sa compile time ang mga tawag sa `$i18n`; sa development, kinukuha ang salita gamit ang pangalan ng key; sa release, gamit ang array index. Kapag nagpalit ng wika, inu-update in-situ ang teksto ng interface nang walang kailangang i-reload ang page.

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

# I-download ang mga component at depensensya nito mula sa CDN o lokal na direktoryo papunta sa ext/webc nang walang gamit ang npm (hindi baguhin ang package.json)
webc add Copy Toast
```

Maaari ring direktang i-import sa browser o sa front-end code gamit ang online URL ang produkto mula sa ikalawang hakbang ng build (ang mga component na purong style ay ini-import para lamang sa side effect):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Istraktura ng Package

- [@webc.site/3d](../../pkg/3d/): Komprisor ng WGSL shader, Rspack loader, at WebGPU verification benchmark tool, makita rin ang [dokumento ng mga 3D tool](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): command-line tool na nagsasama ng scaffolding, debugging, pagsasalin, two-step build, zero-npm download, at proseso ng pag-package para sa static site
- [@webc.site/compile](../../pkg/compile/): compiler para sa abstract syntax tree ng `$i18n`, scanner ng mga imported dependency, at validator para sa compilation ng `.nt` language pack
- Pug template compiler, bumubuo ng server-side HTML rendering function at client-side incremental DOM module
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/) plugin na nagsasama ng Stylus validation, public bootstrap generator, at conversion para sa `$i18n` compilation
- [@webc.site/site](../../pkg/site/): Isang static site at demo subpackage engine na batay sa Pug at Markdown; para sa mga detalye, tingnan ang [Site Build Interface](../../pkg/site/i18n/zh/README.md)

## Directory ng mga Component

- `ui/<pangalan ng module>/`: ang lahat ng first-class module na maaaring i-reference at i-download nang hiwalay ay nakalagay nang direkta sa ilalim ng [ui/](../../ui/):
  - Mga tool na purong JS (camelCase naming, tulad ng [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/), atbp.): sa default, `_.js` at `i18n/<wika>/README.md` lang ang kasama (ang mga module na nangangailangan ng interactive trial, tulad ng `dom`, ay maaari ring maglakip ng `demo/`); walang `_.styl`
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
- [Hero](../../ui/Hero/): Mga istilo ng adaptive layout para sa unang screen ng home page
- [Lg](../../ui/Lg/): pangunahing materyales at design token para sa liquid glass
- [Load](../../ui/Load/): purong CSS na circular loading animation at placeholder container

### Mga Component para sa Interaksyon

- [Bar](../../ui/Bar/): isang top loading progress bar na ipinapakita nang may delay
- [Back](../../ui/Back/): bilog na frosted glass na back button
- [Box](../../ui/Box/): modal pop-up (sumusuporta sa overlay, close button, at pagsara gamit ang Esc)
- [BoxMd](../../ui/BoxMd/): nagpapakita ng multilingual na Markdown dokumento sa isang popup
- [Auth](../../ui/Auth/): namamahala sa mga multi-account session; maaaring i-integrate ang email, mobile, third-party login, registration, at password reset ayon sa pangangailangan
- [Captcha](../../ui/Captcha/) Ikonekta ang click-to-verify na captcha gamit ang callback; sumusuporta sa embedded, popup, at offline demo.
- [Captcha.api](../../ui/Captcha.api/) Ikonekta ang captcha gamit ang binary HTTP, kasama ang sample na server-side na Bun.
- [Card](../../ui/Card/): seamless na frosted glass card at listahan
- [CmdTab](../../ui/CmdTab/): container para sa pagpapalit ng tab sa pagitan ng command line at installation source
- [Copy](../../ui/Copy/): one-click na icon button component para sa pag-copy (may tooltip at auto-reset)
- [Http404](../../ui/Http404/): nag-aalok ng interactive na 404 page at back link
- [I18n](../../ui/I18n/): multilingual switch button at virtual-scroll selection popup
- [Input](../../ui/Input/): floating-label na liquid-glass input box (suportado ang RTL at error state)
- [InputCode](../../ui/InputCode/): nagpapadala ng verification code at namamahala sa resend countdown ayon sa account
- [InputPassword](../../ui/InputPassword/): isang password input box na maaaring palitan ang display at hidden state
- [Menu](../../ui/Menu/): frosted-glass na sidebar navigation menu
- [Nav](../../ui/Nav/): transparent na floating at sticky navigation bar
- [NavMenu](../../ui/NavMenu/): responsive na top navigation bar at mobile drawer menu
- [LinkMenu](../../ui/LinkMenu/) Menu ng panlabas na link sa top bar, sumusuporta sa mga icon ng platform at sa direct access gamit ang isang link
- [Pop](../../ui/Pop/): magaan na glass-style na floating bubble tooltip component
- [Scroll](../../ui/Scroll/): magaan na virtual overlay scrollbar container
- [Search](../../ui/Search/): global command palette search component (suportado ang language switching na may walang-refresh na update)
- [DropMenu](../../ui/DropMenu/): nagbubukas ng mga action gamit ang isang triangle button; suportado ang keyboard navigation at scroll container
- [DropChoice](../../ui/DropChoice/): isang single-select dropdown menu na gumagamit ng left arrow para markahan ang current option
- [DropGrid](../../ui/DropGrid/): isang auto-layout icon menu na nagbubukas gamit ang isang triangle button
- [DropBar](../../ui/DropBar/): nagtitipon ng mga icon button na hindi kasya sa row width papasok sa isang menu
- [Select](../../ui/Select/): liquid-glass na dropdown selector (suportado ang dynamic refresh ng mga option)
- [Side](../../ui/Side/): slide-out na frosted-glass drawer panel mula kaliwa't kanan
- [Tab](../../ui/Tab/): tab-switching component (suportado ang seamless concave corner, pag-update ng tab, at persistence)
- [TagFilter](../../ui/TagFilter/): nagfi-filter ng mga timeline card ayon sa tag
- [Timeline](../../ui/Timeline/): year-grouped na blog timeline sidebar at mobile drawer
- [Toast](../../ui/Toast/): stacked na magaan na message toast bar (suportado ang normal at error state)
- [Toc](../../ui/Toc/): floating na table of contents panel na nagha-highlight habang nag-i-scroll ang main content

### Layout ng Content

- [Code](../../ui/Code/): light-themed na code display container at one-click na pag-copy
- [H1](../../ui/H1/): centered na metal-gradient na heading
- [Md](../../ui/Md/): magaan at ligtas na Markdown rendering component (may copy button sa hydrated code block)
- [O](../../ui/O/): asul na bilog na ring section subheading

### Mga Aseto sa 3D

- [Logo3d](../../ui/Logo3d/): 3D logo sa home page ng official site, may suporta ang slanted entry, bounce hover, at replay sa pag-click
- [Stage3d](../../ui/Stage3d/): Container para sa paglipat ng 3D canvas at static fallback image
- [Text3d](../../ui/Text3d/): Rendering ng 3D text sa maraming wika
- [TextReveal](../../ui/TextReveal/): Animasyon ng pag-ibinigaw ng mga letra at salita
- [Word3d](../../ui/Word3d/): 3D wordmark na synchronized sa mga icon

### Mga Pure JS Tool

- [$i18n](../../ui/$i18n/): naglo-load ng language pack, nagpapalit ng wika, at nag-subscribe sa mga pagbabago sa entries; para sa mga detalye, tingnan ang [Multilingual Runtime](../../ui/$i18n/i18n/zh/README.md).

- [dom](../../ui/dom/) Muling gamitin ang mga node, event, at unmount function
- [ease](../../ui/ease/): Progress ng animasyon, interpolation, at easing functions
- [key](../../ui/key/): keyboard input state detection at accessibility trigger
- [lazyMount](../../ui/lazyMount/): cross-viewport lazy mounting para sa high-overhead na demo o module
- [link](../../ui/link/): same-origin link interception at `_blank` marker para sa mga external na link
- [markdown](../../ui/markdown/): zero-regex state machine Markdown parser at security filter
- [math](../../ui/math/): on-demand na zero-regex TeX-to-MathML compiler
- [net](../../ui/net/)：I-configure ang API prefix ng site, transfer function, at HTTP error callback
- [outTap](../../ui/outTap/): click-outside element listener
- [router](../../ui/router/) Pangasiwaan ang client-side routing, pag-load ng pahina, at pagpapalit ng view
- [rx](../../ui/rx/): minimal na reactive value container at derived subscription
- [scrollHide](../../ui/scrollHide/): itinatago pag-scroll pababa, ipinapakita pag-scroll pataas
- [scrollSpy](../../ui/scrollSpy/): scroll tracking para sa posisyon ng mga heading sa dokumento
- [store](../../ui/store/): local na persistent key-value read/write
- [textFit](../../ui/textFit/): Off-screen canvas measurement at dynamic font size adaptation
- [textSegment](../../ui/textSegment/): Paghahati ng text ayon sa mga salita at grapheme
- [wgpu](../../ui/wgpu/): Mga lightweight WebGPU runtime primitives at shared shader snippets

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
