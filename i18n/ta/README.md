# webc

Web மற்றும் Lynx ஆகிய இரண்டையும் உள்ளடக்கிய ஃப்ரேம்வொர்க் இல்லாத function-based கூறு அமைப்பும் build toolchain-ும்.

ஒவ்வொரு கூறும் தனியான directory-ல் source code, styles, multilingual entries, preview entry ஆகியவற்றைக் கொண்டு வைக்கப்படுகிறது; build நிலையில் zero npm dependency, நேரடியாக download செய்து modify செய்யவோ அல்லது online URL `import` மூலம் import செய்யவோ முடியும் native ESM artifacts-ஐ output செய்ய உதவுகிறது.

[oxc-parser](https://www.npmjs.com/package/oxc-parser) அடிப்படையில், compile நிலையில் `$i18n` calls-ஐ position-index அடிப்படையிலான language pack access ஆக rewrite செய்கிறது; language switch-இல் UI text in-place refresh செய்ய page reload தேவையில்லை.

Development நிலையில், ஒவ்வொரு கூறும் on-demand entries load செய்கிறது; hot-update ஆதரவு உண்டு; standalone published packages ஒவ்வொரு கூறும் corresponding language-ஐ on-demand load செய்யும்; full-site build-ல் language வாரியாக content-hash files ஆக merge செய்யப்படுகிறது; விரும்பினால் object storage-க்கு upload செய்யவோ அல்லது local directory-க்கு write செய்யவோ முடியும்.

## Install

CLI tool-ஐ globally install செய்யவும் ([Bun](https://bun.sh/) முன்னதாக install செய்ய வேண்டும்):

```sh
bun i -g @webc.site/cli
```

## Usage

கூறு உருவாக்குதல், showcase site preview start செய்தல், two-step build மூலம் standalone component package உருவாக்கி consumer project-ல் download செய்தல்:

```sh
# New component scaffold உருவாக்குதல்
webc new Alert

# Full-component showcase site preview start செய்தல்
webc dev

# Single-component isolated debug start செய்தல் (விருப்பத்திற்கு Lynx debug stream enable செய்யலாம்)
webc dev Copy --lynx

# Step 1: Readable, zero npm dependency, downloadable component dist/dl-க்கு build செய்தல்
webc dl

# Step 2: dist/dl-லிருந்து online URL reference மற்றும் npm publish dual-layer package dist/pub-க்கு build செய்தல்
webc pub

# CDN அல்லது local directory-லிருந்து zero npm ஆக component மற்றும் அதன் dependencies src/ui-க்கு download செய்தல் (package.json modify செய்யாது)
webc add Copy Toast -o src/ui

# Full-site production assets மற்றும் content-hash language packs build செய்தல்
webc build --target all
```

Browser-ல் அல்லது frontend code-ல் நேரடியாக online URL மூலம் Step 2 build artifacts import செய்யலாம்:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Package structure

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): CLI tool; scaffold, debug, translation, two-step build, zero npm download, full-site packaging pipeline ஆகியவற்றை integrate செய்கிறது
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): `$i18n` AST கட்டியாளர், import dependency கிளக்கர், `.nt` மொழி தொகுப்பு கட்டி சரிபார்ப்பாளர்
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): பலமொழி நிலை மேலாண்மை, உலகளாவிய cross-instance bus, cross-tab broadcast, இரு-முனை runtime loader
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): Web மற்றும் [Lynx](https://lynxjs.org/) build configuration-ஐ unify செய்யும் [Rsbuild](https://rsbuild.dev/) plugin மற்றும் showcase site middleware
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): browser native node செயல்பாடுகள், style injection, event binding, clipboard, virtual scrollbar primitives
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): Lynx Element PAPI அடிப்படையிலான dual-end aligned node primitives மற்றும் main-background dual-thread bridge
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): Minimal pure-function reactive value containers மற்றும் derived subscription primitives

## Component directory

ஒவ்வொரு கூறும் `ui/<component-name>/` கீழ் அமைந்துள்ளது; runtime மற்றும் documentation resources அனைத்தையும் self-contained ஆக கொண்டுள்ளது:

- `_.js`: கூறு main entry; mount function `(dom, ...args) => unmount`-ஐ export செய்கிறது
- `_.styl`: [Stylus](https://stylus-lang.com/) styles; component root class name scope-இல் எழுதப்படுகிறது; cross-component `@import` இல்லை
- `i18n/<language>/_.nt`: Single-level flat key-value entries; [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) template interpolation ஆதரவு உண்டு
- `i18n/<language>/README.md`: கூறு documentation; முதல் வரி title, showcase site index summary-க்கு பயன்படுகிறது
- `demo/`: Independent preview entry; standalone download package build செய்யும்போது automatically ignore செய்யப்படும்

## Built-in components

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): Label மற்றும் multi-line description கொண்ட container card
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): One-click copy button; status indication மற்றும் auto-reset உண்டு
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): dropdown மொழி தேர்வான்
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): cross-platform தனிப்பயன் floating scrollbar கூற்று
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): நிலை-மாற்று tab panel
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): Top light notification; auto-close, queue replacement, Esc அழுத்தினால் dismiss ஆக ஆதரவு உண்டு

## Translation configuration

`webc tran` execute செய்தாலோ அல்லது build command-ல் `--tran` pass செய்தாலோ, [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) மூலம் `.nt` entries மற்றும் documentation translate செய்யப்படும்.

Repository root directory-ல் `i18n.nt` example:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Scan மற்றும் translate செய்ய வேண்டிய directory wildcard
- `from`: மூல மொழி குறியீடு
- `to`: Target language code list; விடுவிட்டால் tool-இல் built-in அனைத்து target languages-க்கும் translate செய்யப்படும்

ஒவ்வொரு sub-package-யின் API description மற்றும் CLI complete parameter list [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli) documentation-ல் காணலாம்.
