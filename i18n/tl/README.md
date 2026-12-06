# webc

Isang frameworkless na sistema ng functional component at build toolchain na tumatakbo sa Web at Lynx.

Bawat component ay nakalagay sa sarili nitong directory kasama ang source code, style, multilingual na mga entry, at preview entry; sa build stage, sinusuportahan nito ang pag-output ng native ESM na produkto na may zero npm dependency, na maaaring direktang i-download at baguhin o i-`import` online gamit ang URL.

Batay sa [oxc-parser](https://www.npmjs.com/package/oxc-parser), isinusulat muli nito sa compile time ang mga tawag sa `$i18n` para maging pag-access sa language pack gamit ang positional index; kapag nagpalit ng wika, ina-update agad ang teksto sa interface nang hindi kailangang i-reload ang page.

Sa development stage, karga ang mga entry ayon sa component at sinusuportahan ang hot update; sa independent na release package, karga ang kaukulang wika ayon sa component; para sa buong-site build, pinagsasama-sama ito ayon sa wika at ginagawang mga file na may content hash, na maaaring i-upload sa object storage o isulat sa lokal na directory.

## Gabay sa Pagbuo

- [Proseso ng Paggawa ng Kumponente](./dev.md): apat-na-antayang arkitektura ng pag-reuse, paglikha ng scaffold, pagsulat ng lohika at proseso ng pag-accept
- [Pamantayan sa Estilo at Seamless na Disenyo](./styl.md): base na sistema ng `Lg`/`Bg`/`Btn`, pag-iwas sa class name conflict at pamantayan sa liquid glass
- [Gabay sa Pag-sulat at Pag-debug ng Demo](./demo.md): zero-backend preview, hot reload at browser acceptance checklist
- [Compile-time na I18n at Dokumentasyon na Pamantayan](./i18n.md): format ng mga entry, `$i18n` makro, responsive refresh ng dynamic data source at pagsasalin
- [Gabay sa Cross-end Debugging ng Lynx](./lynx.md): dual-end primitive mapping, automated CSS compatibility handling, SSE hot reload at desktop/real-device preview

## Pag-install

I-install ang command-line tool nang global (kailangan munang i-install ang [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Sa pagbuo ng source code ng repo na ito, pagkatapos i-install ang mga dependency, maaaring mabilis na i-run gamit ang mga script:

```sh
bun i
bun dev
bun test
```

## Paggamit

Gumawa ng component, simulan ang preview ng showcase site, at i-build ang independent component package sa dalawang hakbang para ma-download sa consuming project:

```sh
# Gumawa ng bagong component scaffold
webc new Alert

# I-launch ang full component showcase site preview (browser: http://127.0.0.1:3000)
webc dev

# I-launch ang isolated debugging ng single component (browser: http://127.0.0.1:3000)
webc dev Copy

# I-launch ang Web + Lynx dual-end real-time build at debugging stream
webc dev Copy --lynx

# Sagutin rin ang desktop Lynxtron window at i-enable ang hot reload
webc dev Copy --desktop

# I-build at i-preview nang lokal ang standalone static showcase site
webc site --preview

# Unang hakbang: I-build ang component na mababasa, may zero npm dependency, at mada-download sa dist/dl
webc dl

# Ikalawang hakbang: Mula sa dist/dl, i-build ang two-layer package para sa online URL reference at npm release sa dist/pub
webc pub

# I-download ang component at mga dependency nito mula sa CDN o lokal na directory nang walang npm sa src/ui (hindi binabago ang package.json)
webc add Copy Toast -o src/ui

# I-build ang production resources at content-hash language packs para sa buong site
webc build --target all
```

Maaari ring i-import nang direkta sa browser o frontend code ang produkto mula sa ikalawang hakbang gamit ang online URL:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Lynx Preview at Debugging

Pagkatapos i-run ang `webc dev <pangalan ng kumponente> --lynx`, sa terminal ay isasagawa sa parehong pagkakataon ang Web dev service at Lynx bundle service:

- `http://127.0.0.1:3000` ang Web preview page ng kumponenteng iyon, maaaring buksan sa browser para mag-check ng estilo at interaksyon.
- `http://127.0.0.1:3001/main.lynx.bundle` ang binary artifact na para sa Lynx native rendering engine, kung i-access ng ordinaryong browser ay ma-download ang file, kailangan ng Lynx container ang pag-load at preview:
  - Desktop Lynxtron (sumusuporta sa SSE channel `/_webc_reload` para sa auto-refresh, host entry ay [main.js](../../desktop/lynxtron/main.js)):
    - Sa unang paggamit, i-install muna ang desktop host dependencies: `cd desktop/lynxtron && bun i @lynx-js/lynxtron`
    - Pagkatapos ay i-run direkta ang `webc dev Copy --desktop` (o sa loob ng repo, `bun dev Copy --desktop`) para sa auto-launch ng desktop window
    - Kung ang `--lynx` service ay naka-run, maaari ring manu-mano ang pag-launch at konekta: `WEBC_LYNX_URL=http://127.0.0.1:3001/main.lynx.bundle desktop/lynxtron/node_modules/.bin/lynxtron desktop/lynxtron`
  - Phone o emulator Lynx Explorer: buksan ang local network address na i-print din sa terminal `http://<LAN_IP>:3001/main.lynx.bundle` (hindi gamitin ang `127.0.0.1` sa real device), o i-generate ang QR code ng LAN address para sa scan preview.
- Sa pag-build tungo sa `lynx` target, ang toolchain ay mag-dynamically load ng adapter ayon sa target, awtomatikong i-expand ang `inset` shorthand bilang four-side positioning at tanggalin ang mga `-webkit-*`, Web progressive enhancement properties at `:focus-within` / `::-webkit-*` selectors na hindi sinususuportahan ng Lynx, upang ma-zero-warning ang output artifact; detalyes ay [Gabay sa Cross-end Debugging ng Lynx](./lynx.md).

## Istraktura ng package

- [@webc.site/cli](../../pkg/cli/): command-line tool, nakasama ang scaffolding, debugging, translation, two-step build, zero npm download at full-site packaging flow
- [@webc.site/compile](../../pkg/compile/): `$i18n` abstract syntax tree compiler, import dependency scanner at `.nt` language pack compile validator
- [@webc.site/i18n](../../pkg/i18n/): multi-language state management, global cross-instance bus, cross-tab broadcast at dual-end runtime loader
- [@webc.site/rsbuild](../../pkg/rsbuild/): unified Web at [Lynx](https://lynxjs.org/) build config na [Rsbuild](https://rsbuild.dev/) plugin, target-based dynamic adapter loading, Lynx CSS compatibility handler at showcase site middleware
- [@webc.site/web](../../pkg/web/): browser node primitives na base sa `classList`, native `<button>`, `AbortController` at passive listeners, clipboard at virtual scrollbar
- [@webc.site/lynx](../../pkg/lynx/): dual-end aligned node primitives na base sa Lynx Element PAPI (kasama ang dual-end state class mapping) at main-background dual-thread bridge

## Directory ng component

- `ui/<pangalan ng module>/`: ang lahat ng first-class modules na maaaring mag-isa na i-reference at i-download ay nagkakasama sa ilalim ng [ui/](../../ui/):
  - Pure JS tools (lower camelCase naming, hal. [key](../../ui/key/), [outTap](../../ui/outTap/), [route](../../ui/route/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [store](../../ui/store/)): may `_.js` at `i18n/<wika>/README.md` lamang, walang `_.styl` at `demo/`, maaaring tingnan sa showcase site ang paraan ng pag-install at dokumentasyon
  - Base styles (`Lg`, `Bg`, `Btn`): `_.js` ay nag-import lamang ng sariling `_.styl` at mga dependent na base styles, hindi nakadepende sa `@webc.site/web`
  - Interactive at typography components (upper camelCase naming): may `_.js`, `_.styl`, `i18n/<wika>/README.md` at `demo/`, nag-e-export ng pure function mount interface `(dom, ...args) => unmount`
  - `i18n/<wika>/_.nt`: Isang layer na flat key-value entry na sumusuporta sa [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) template interpolation
  - `demo/`: standalone preview entry point, awtomatikong ini-ignore kapag nag-build ng standalone download package, walang demo ang pure JS modules
- `site/`: component showcase site assembly layer, tingnan ang [site/](../../site/), pinapanatili lang ang routing, `/ls` at `/doc` data fetching at page skeleton, ang lahat ng common interaction at state ay nag-a-reuse mula sa `ui/`

## Mga built-in component

### Base Styles

- [Bg](../../ui/Bg/): seamless silk soft-light canvas background
- [Btn](../../ui/Btn/): liquid glass unified button system
- [Lg](../../ui/Lg/): liquid glass base material at design tokens

### Interactive Components

- [Back](../../ui/Back/): round frosted glass back button
- [Box](../../ui/Box/): modal popup box (sumusuporta sa mask, close button at Esc close)
- [Card](../../ui/Card/): seamless frosted glass cards at lists
- [Copy](../../ui/Copy/): one-click copy icon button component (kasama ang tooltip at auto-reset)
- [I18n](../../ui/I18n/): multi-language switch button at virtual scroll select popup
- [Nav](../../ui/Nav/): transparent floating sticky-top navigation bar
- [Pop](../../ui/Pop/): lightweight glass-state floating bubble tooltip component
- [Scroll](../../ui/Scroll/): lightweight dual-end virtual overlay scrollbar container
- [Search](../../ui/Search/): global command palette search component (sumusuporta sa language switch na walang refresh)
- [Select](../../ui/Select/): liquid glass dropdown selector (sumusuporta sa dynamic refresh ng options)
- [Tab](../../ui/Tab/): tab switching component (sumusuporta sa seamless concave corners at persistence)
- [Toast](../../ui/Toast/): stacked lightweight message toast (sumusuporta sa normal at error state)

### Content Typography

- [Code](../../ui/Code/): light code display container at one-click copy
- [H1](../../ui/H1/): centered metal gradient title header
- [Md](../../ui/Md/): lightweight safe Markdown rendering component
- [O](../../ui/O/): blue circle ring section subtitle

### Pure JS Tools

- [key](../../ui/key/): keyboard input state detection at accessibility trigger
- [outTap](../../ui/outTap/): click-outside element listener
- [route](../../ui/route/): lightweight History API single-page routing
- [rx](../../ui/rx/): minimal reactive value container at derived subscription
- [scrollHide](../../ui/scrollHide/): scroll down hide, scroll up show
- [store](../../ui/store/): local persistent key-value read/write

## Pagsusuri at Verifikasyon

Sa repo root, i-run ang `bun test` para sa full test suite, na sumasaklaw:

- `$i18n` compile-time rewrite, dependency scanning at `.nt` validation
- Web at Lynx dual-end headless component runtime (kasama ang cross-thread language switching at state class persistence)
- Full `ui/` components na Lynx `main.lynx.bundle` zero-warning packaging gate
- Two-step distribution build (`dl` -> `pub` -> `add`), CLI flow at standalone static showcase site build

## Konpigurasyon ng translation

Kapag pinapatakbo ang `webc tran` o ipinapasa ang `--tran` sa build command, isinasalin nito ang mga `.nt` entry at dokumentasyon gamit ang [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Halimbawa ng [i18n.nt](../../i18n.nt) sa repo root:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Wildcard para sa directory na i-scan para sa translation
- `from`: Source language code
- `to`: Listahan ng target language code; kung wala, isasalin sa lahat ng built-in target language ng tool

Mga detalye ng interface ng bawat sub-package at buong listahan ng CLI parameters ay nakasa sa [CLI Document](../../pkg/cli/i18n/zh/README.md).
