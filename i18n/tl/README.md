# webc

Isang frameworkless na sistema ng functional component at build toolchain na tumatakbo sa Web at Lynx.

Bawat component ay nakalagay sa sarili nitong directory kasama ang source code, style, multilingual na mga entry, at preview entry; sa build stage, sinusuportahan nito ang pag-output ng native ESM na produkto na may zero npm dependency, na maaaring direktang i-download at baguhin o i-`import` online gamit ang URL.

Batay sa [oxc-parser](https://www.npmjs.com/package/oxc-parser), isinusulat muli nito sa compile time ang mga tawag sa `$i18n` para maging pag-access sa language pack gamit ang positional index; kapag nagpalit ng wika, ina-update agad ang teksto sa interface nang hindi kailangang i-reload ang page.

Sa development stage, karga ang mga entry ayon sa component at sinusuportahan ang hot update; sa independent na release package, karga ang kaukulang wika ayon sa component; para sa buong-site build, pinagsasama-sama ito ayon sa wika at ginagawang mga file na may content hash, na maaaring i-upload sa object storage o isulat sa lokal na directory.

## Pag-install

I-install ang command-line tool nang global (kailangan munang i-install ang [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Paggamit

Gumawa ng component, simulan ang preview ng showcase site, at i-build ang independent component package sa dalawang hakbang para ma-download sa consuming project:

```sh
# Gumawa ng bagong component scaffold
webc new Alert

# Simulan ang preview ng showcase site para sa lahat ng component
webc dev

# Simulan ang isolated debugging para sa isang component (opsyonal na i-enable ang Lynx debugging stream)
webc dev Copy --lynx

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

## Istraktura ng package

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): Command-line tool na nagsasama ng scaffold, debugging, translation, two-step build, zero npm download, at buong-site packaging workflow
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): `$i18n` abstract syntax tree compiler, import dependency scanner, at `.nt` language pack compiler-validator
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): Multilingual state management, global cross-instance bus, cross-tab broadcasting, at dual-end runtime loader
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): [Rsbuild](https://rsbuild.dev/) plugin at showcase site middleware para sa pinag-isang build configuration ng Web at [Lynx](https://lynxjs.org/)
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): Mga primitive para sa native node operation, style injection, event binding, clipboard, at virtual scrollbar sa browser
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): Mga dual-end aligned node primitive at main-backend dual-thread bridge batay sa Lynx Element PAPI
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): Minimalist na pure-function reactive value container at derived subscription primitive

## Directory ng component

Bawat component ay nasa ilalim ng `ui/<pangalan ng component>/` at self-contained kasama ang lahat ng runtime at dokumentasyong resource:

- `_.js`: Pangunahing entry point ng component, nag-e-export ng mount function na `(dom, ...args) => unmount`
- `_.styl`: [Stylus](https://stylus-lang.com/) style na nakasulat sa scope ng root class name ng component; hindi gumagamit ng `@import` sa pagitan ng mga component
- `i18n/<wika>/_.nt`: Isang layer na flat key-value entry na sumusuporta sa [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) template interpolation
- `i18n/<wika>/README.md`: Dokumentasyon ng component; ang unang linya ng pamagat ay ginagamit para sa summary ng index sa showcase site
- `demo/`: Independent na preview entry na awtomatikong hindi isinasama kapag nagbu-build ng independent download package

## Mga built-in component

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): Container card na may label at multi-line na deskripsyon
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): One-click copy button na may status prompt at automatic reset
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): Dropdown language selector
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): Cross-platform custom floating scrollbar container
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): State-switching tab panel
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): Top-level light notification na sumusuporta sa automatic close, queue replacement, at pag-exit gamit ang Esc

## Konpigurasyon ng translation

Kapag pinapatakbo ang `webc tran` o ipinapasa ang `--tran` sa build command, isinasalin nito ang mga `.nt` entry at dokumentasyon gamit ang [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Halimbawa ng `i18n.nt` sa root ng repository:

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

Para sa detalyadong paliwanag ng interface ng bawat subpackage at kumpletong listahan ng command-line parameter, tingnan ang dokumentasyon ng [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli).
