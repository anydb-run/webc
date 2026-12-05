# webc

Web ଓ Lynx ଦ୍ୱୟରେ framework-ମୁକ୍ତ functional component ପ୍ରଣାମ ଓ build toolchain।

ପ୍ରତ୍ୟେକ component ଏକ ସ୍ୱତନ୍ତ୍ର directory ରେ source code, style, multilingual entries ଓ preview entry ରଖିଥାଏ; build ପର୍ଯ୍ୟାୟରେ zero npm dependency, ସିଧା download କରି modify କରିବା କିମ୍ବା online URL `import` କରିବାର native ESM output ସମ୍ଭବ।

[oxc-parser](https://www.npmjs.com/package/oxc-parser) ଉପରେ compile-time ରେ `$i18n` calls କୁ position-based index ଦ୍ୱାରା language pack access ରେ rewrite କରାଯାଏ, language switch ସମୟରେ page reload ନ କରା ଇଣ୍ଟରଫେସ୍ text ସ୍ଥାନୀୟ ଭାବେ update ହୁଏ।

Dev phase ରେ component-ଭିତ୍ତିକ on-demand entry load ହୁଏ ଓ hot update ସହାୟତା ରହେ; standalone package component-ଭିତ୍ତିକ on-demand language load ହୁଏ; full-site build ରେ language-ଭିତ୍ତିକ content-hash file ରେ merge ହୁଏ, object storage କୁ upload କିମ୍ବା local directory ରେ write କରିବାର option ରହେ।

## install କରିବା

Global install CLI tool (ମୂଳତଃ [Bun](https://bun.sh/) install କରିବା ଆବଶ୍ୟକ):

```sh
bun i -g @webc.site/cli
```

## usage

component create କରିବା, showcase site preview start କରିବା, two-step build standalone component package ଓ consumer project ରେ download କରିବା:

```sh
# ନୂତନ component scaffold create କରିବା
webc new Alert

# ସମସ୍ତ component showcase site preview start କରିବା
webc dev

# single component isolated debug start କରିବା (Lynx debug stream on କରିବାର option)
webc dev Copy --lynx

# ପ୍ରଥମ step: readable, zero npm dependency ର download-able component dist/dl ରେ build କରିବା
webc dl

# ଦ୍ୱିତୀୟ step: dist/dl ଠାରୁ online URL reference ଓ npm publish ର double-layer package dist/pub ରେ build କରିବା
webc pub

# CDN କିମ୍ବା local directory ରେ zero npm ଇସ୍ତେମାଳକରେ component ଓ ତାହାର dependencies src/ui ରେ download (package.json change ନ କରା)
webc add Copy Toast -o src/ui

# full-site production assets ଓ content-hash language pack build କରିବା
webc build --target all
```

ସିଧା browser କିମ୍ବା frontend code ରେ online URL ଦ୍ୱାରା ଦ୍ୱିତୀୟ step ର build output import କରିବା ମଧ୍ୟ ସମ୍ଭବ:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## package structure

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): CLI tool, scaffold, debug, translation, two-step build, zero npm download ଓ full-site packaging process integrate କରିଥିବା
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): `$i18n` AST compiler, import dependency scanner ଓ `.nt` language pack compile validator
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): multilingual state management, global cross-instance bus, cross-tab broadcast ଓ dual-runtime loader
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): Web ଓ [Lynx](https://lynxjs.org/) build config unify କରିବା [Rsbuild](https://rsbuild.dev/) plugin ଓ showcase site middleware
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): browser native node manipulation, style injection, event binding, clipboard ଓ virtual scrollbar primitives
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): Lynx Element PAPI-ଆଧାରିତ dual-aligned node primitives ଓ main-background dual-thread bridge
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): minimal pure-function reactive value container ଓ derived subscription primitives

## component directory

ପ୍ରତ୍ୟେକ component `ui/<component name>/` ତଳେ ରହେ, ସମସ୍ତ runtime ଓ documentation resources self-contained:

- `_.js`: component ର main entry, mount function `(dom, ...args) => unmount` export କରେ
- `_.styl`: [Stylus](https://stylus-lang.com/) style, component root class name scope ରେ ଲେଖାଯାଏ, cross-component `@import` ନୁହେଁ
- `i18n/<language>/_.nt`: ଏକ-ସ୍ତରୀୟ flat key-value entries, [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) template interpolation ସହାୟତା
- `i18n/<language>/README.md`: component documentation, ପ୍ରଥମ line ର title showcase site index summary କ୍ଷେତ୍ରରେ ବ୍ୟବହୃତ
- `demo/`: standalone preview entry, standalone download package build ସମୟରେ auto-ignored

## built-in components

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): label ଓ multi-line description ସହିତ container card
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): one-click copy button, status indicator ଓ auto-reset ସହିତ
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): dropdown ଭାଷା selector
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): ପ୍ରତି-ପ୍ଲାଟଫରମ୍ custom floating scrollbar container
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab)：ଅବସ୍ଥା ପରିବର୍ତ୍ତନ ତାବ୍ ପ୍ୟାନେଲ୍
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): top lightweight notification, auto-close, queue replace ଓ Esc key ଦ୍ୱାରା dismiss support

## translation configuration

`webc tran` execute କିମ୍ବା build command ରେ `--tran` pass କରିବା ସମୟରେ, [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) ଦ୍ୱାରା `.nt` entries ଓ documents translate ହୁଏ।

Repository root directory ର `i18n.nt` example:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: scan କରିବା ପାଇଁ translation directory glob pattern
- `from`: source ଭାଷା code
- `to`: target language code list, omit କରିଲେ tool ର built-in ସମସ୍ତ target language ରେ translate ହୁଏ

ପ୍ରତ୍ୟେକ sub-package ର interface description ଓ CLI ର complete parameter list [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli) documentation ରେ ଦେଖନ୍ତୁ।
