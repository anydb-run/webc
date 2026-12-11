# webc

ລະບົບ Web components ແບບ function ທີ່ງ່າຍດາຍ, ບໍ່ຕ້ອງໃຊ້ framework ແລະ build toolchain ທີ່ດີເລີດ.

ແຕ່ລະ component ຈັດເກັບຢູ່ໃນໂຟເດີຍດຽວ ເອົາ source code, style, ເອກະລັກຫຼາຍພາສາ ແລະ ລາຄາ preview ໄວ້; ຂັ້ນຕອນ build ດຸ່ມການ output ESM ແບບ native ທີ່ບໍ່ມີ npm dependencies, ສາມາດ download ໄປກຳລັບໄດ້ ຫຼື import ຜ່ານ URL ໄດ້.

ຕັ້ງອີງ [oxc-parser](https://www.npmjs.com/package/oxc-parser) ໃນຂັ້ນຕອນ compile ຈະເລີ່ງ `$i18n` ເປັນການອ່ານ language pack ໂດຍໃຊ້ index ຕາມຕຳແໜ່ງ; ເມື່ອປ່ຽນພາສາ ຈະ update ສັນຍາລັກໃນ UI ໃນບ່ອນດຶ່ວ ໂດຍບໍ່ຕ້ອງ reload ເອກະລັກ.

ໃນຂັ້ນຕອນ develop ຈະ load ເອກະລັກຕາມ component ທີ່ຕ້ອງການ ແລະ ດຸ່ມ hot update; ໂປຣແກມ publish ແບບ standalone ແລະ component demo ຈະ lazy load language pack ທີ່ກ່ຽວຂ້ອງຕາມ component ທີ່ຕ້ອງການແຍກກັນ; ສັນຍາລັກຫຼັກຂອງເວັບທັງໝົດ ຈະ merge ເປັນໄຟ້ content-hash ຕາມພາສາ, ສາມາດ upload ໄປ object storage ຫຼື ຂຽນລົງ local directory ໄດ້.

## ກຣັດນຳການພັດທະນາ

- [ຂັ້ນຕອນການພັດທະນາ component](./dev.md): ຮູບແບບ 4 ຊັ້ນ reuse architecture, ສ້າງ scaffold, ໃຊ້ logic ແລະ ຂັ້ນຕອນຢັ້ງຮູບ
- [ໂໜດ ແລະ ສິ່ງກຳນົດ design seamless](./styl.md): ລະບົບ ບຳລັກ `Lg`/`Bg`/`Btn`, ປ້ອງກັນ class ແຖວ ແລະ ສິ່ງກຳນົດ liquid glass
- [ກຣັດນຳການສ້າງ demo ແລະ ທົບທຶນ](./demo.md): preview ທີ່ບໍ່ຕ້ອງໃຊ້ backend, ຫຼາຍພາສາຕາມຕ້ອງການ, hot update ແລະ ສະຖານະການຢັ້ງຮູບໃນ browser
- [ສິ່ງກຳນົດ compile ແລະ ຕັກສິນຫຼາຍພາສາ](./i18n.md): ຮູບແບບ ເອກະລັກ, `$i18n` ແປກຣັດ, ດຳເນີນ data source ທີ່ reactive ແລະ ປ່ຽນພາສາ

## ການຕິດຕັ້ງ

ຕິດຕັ້ງ command-line tool ແບບ global (ຕ້ອງຕິດຕັ້ງ [Bun](https://bun.sh/) ກ່ອນ):

```sh
bun i -g @webc.site/cli
```

ເມື່ອກຳລັບ source code ໃນ repo ນີ້, ຫຼັງຈາກຕິດຕັ້ງ dependencies ແລ້ວ ສາມາດ run ໄດ້ຜ່ານ script:

```sh
bun i
bun dev
bun test
```

## ການໃຊ້

ສ້າງ component, ເລີ່ມ preview ເວັບແຖວສະແດງ, build ໂປຣແກມ component ແບບ standalone 2 ຂັ້ນຕອນ ແລະ download ໄປໃຫ້ project ທີ່ໃຊ້:

```sh
# ສ້າງ scaffold ສຳລັບ component ໃໝ່
webc new Alert

# ເລີ່ມ preview ເວັບແຖວສະແດງທັງໝົດ component (ເຂົ້າຜ່ານ browser ທີ່ http://127.0.0.1:3000)
webc dev

# ເລີ່ມ debug component ແບບ standalone (ເຂົ້າຜ່ານ browser ທີ່ http://127.0.0.1:3000)
webc dev Copy

# Build ແລະ preview ເວັບແຖວ static ແບບ standalone ໃນ local (HTML + Islands + demo lazy load language pack)
webc site --preview

# ຂັ້ນຕອນທີ 1: Build component ແບບ readable, ທີ່ບໍ່ມີ npm dependencies, ສະມາດ download ໄດ້ ໄປ dist/dl
webc dl

# ຂັ້ນຕອນທີ 2: ຈາກ dist/dl build ໂປຣແກມ 2 ຊັ້ນ (online URL reference ແລະ npm publish) ໄປ dist/pub
webc pub

# Download component ແລະ dependencies ຈາກ CDN ຫຼື local directory ໄປ src/ui (ບໍ່ປ່ຽນ package.json)
webc add Copy Toast -o src/ui
```

ກໍສາມາດນຳເຂົ້າຜົນຜະລິດການສ້າງແບບລ່າງຂັ້ນຕອນທີສອງຜ່ານ URL ແບບອອນລາຍໂດຍກົງໃນເບຣົວເຊີ ຫຼື ລະຫັດຝັ່ງໜ້າໄດ້ (ສ່ວນປະກອບສະໄຕລ໌ລ້ວນໆນຳເຂົ້າເພື່ອຜົນຂ້າງຄຽງເທົ່ານັ້ນ):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## ໂຄງສ້າງ package

- [@webc.site/cli](../../pkg/cli/): command-line tool, ສະຫຼຸບ scaffold, debug, ປ່ຽນພາສາ, 2-ຂັ້ນຕອນ build, ວິທີ download ທີ່ບໍ່ຕ້ອງໃຊ້ npm ແລະ static site packaging
- [@webc.site/compile](../../pkg/compile/): `$i18n` AST compiler, import dependency scanner ແລະ `.nt` language pack compile validator
- [@webc.site/i18n](../../pkg/i18n/): ການບຳລຸງ state ຫຼາຍພາສາ, global bus ທີ່ຂ້າມ instance, broadcast ຂ້າມ tab ແລະ runtime on-demand loader
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/) plugin ທີ່ສະຫຼຸບ Stylus validator, public bootstrap generator ແລະ `$i18n` compile transform
- [@webc.site/site](../../pkg/site/): static site ແລະ demo sub-package engine ທີ່ຕັ້ງອີງ Pug ແລະ zero-regex Markdown (ເພີ່ມ site map, RSS, RealFavicon ແລະ timeline)

## ໂຟເດີ component

- `ui/<ຊື່_module>/`: ທຸກ module ທີ່ສະມາດ reference ແລະ download ໄດ້ແຍກກັນ ຈະຖືກຈັດຢູ່ໃນ [ui/](../../ui/) ທັງໝົດ:
  - ເຄື່ອງມື JS ລ້ວນໆ (ໃຊ້ການຕັ້ງຊື່ແບບ camelCase, ເຊັ່ນ [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) ແລະ ອື່ນໆ): ໂດຍປົກກະຕິຈະມີພຽງ `_.js` ແລະ `i18n/<ພາສາ>/README.md` (ໂມດູນທີ່ຕ້ອງການທົດລອງໃຊ້ງານແບບໂຕ້ຕອບ ເຊັ່ນ `dom` ກໍສາມາດລວມ `demo/` ເຂົ້າມາໄດ້), ບໍ່ມີ `_.styl`
  - ສ່ວນປະກອບສະໄຕລ໌ພື້ນຖານ (ຄລາສ `style`, ໃຊ້ການຕັ້ງຊື່ແບບ PascalCase): ມີພຽງ `_.styl` ແລະ `_.js` ທີ່ເປັນຈຸດເຂົ້າສຳລັບຜົນຂ້າງຄຽງໂດຍບໍ່ມີການສົ່ງອອກ JS ໃດໆ (ນຳເຂົ້າສະໄຕລ໌ຂອງຕົນເອງ ແລະ ສະໄຕລ໌ພື້ນຖານທີ່ຕ້ອງອາໄສ), ອ້າງອີງໂດຍກົງຜ່ານ `import 'https://.../Load.js'`
  - ສ່ວນປະກອບການໂຕ້ຕອບ ແລະ ການຈັດໜ້າ (ຄລາສ `ui`, ໃຊ້ການຕັ້ງຊື່ແບບ PascalCase): ລວມມີ `_.js`, `_.styl`, `i18n/<ພາສາ>/README.md` ແລະ `demo/`, ສົ່ງອອກອິນເຕີເຟດການຕິດຕັ້ງແບບຟັງຊັນລ້ວນໆ
  - `i18n/<ພາສາ>/_.nt`: ເອກະລັກ flat ແບບ single-level key-value, ດຸ່ມການ insert ຜ່ານ [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) template
  - `demo/`: ລາຄາ preview ແຍກກັນ ແລະ ເອກະລັກ demo ແບບ `demo/i18n/<ພາສາ>/_.nt` ທີ່ build `dl`/`pub` component package ແລະ main site language pack ຈະ automatic isolate, ບໍ່ປ່ອມໄປໃນ homepage
- `site/`: ຊັ້ນ assemble ສຳລັບ component display site, ເບິ່ງ [site/](../../site/), ຕັ້ງອີງ [site.nt](../../site/site.nt) ແລະ Pug template ເພື່ອ assemble ກະດູກ ແລະ interactive island ຂອງເວັບທັງໝົດ

## Component ແບບ built-in

### Basic style

- [Badge](../../ui/Badge/): Badge label ແບບ liquid glass
- [Bg](../../ui/Bg/): Background canvas ແບບ seamless ທີ່ມີກຳຫຼວດ silk ຫຼ້າງ
- [Btn](../../ui/Btn/): ລະບົບ button ແບບ liquid glass ທີ່ສະແດງ
- [DocGrid](../../ui/DocGrid/)：ໂຄງສ້າງ grid ລາຍຍະນະ ສອງລາຍ ແລະ ສາມລາຍ
- [Lg](../../ui/Lg/): Basic material ແລະ design tokens ຂອງ liquid glass
- [Load](../../ui/Load/): ແອນນິເມຊັນໂຫຼດແບບວົງມົນດ້ວຍ CSS ລ້ວນໆ ແລະ ກ່ອງຕັ້ງຖິ່ນ

### Interactive component

- [Back](../../ui/Back/): Button ລຸບກຳຫຼວດ frosted glass ສຳລັບກັບຄືນ
- [Box](../../ui/Box/): Modal popup (ຮູບ overlay, ທ່ຽງປິດ ແລະ Esc ປິດ)
- [Captcha](../../ui/Captcha/): CAPTCHA visual interactive ແບບ binary ທີ່ບໍ່ຕ້ອງໃຊ້ dependencies ແລະ popup flow
- [Card](../../ui/Card/): Card ແບບ seamless frosted glass ແລະ list
- [CmdTab](../../ui/CmdTab/)：ຕົວທຸລະກອບປ່ຽນແປງແທັກລະຫວ່າງແຖບຄື້ນ ແລະ ແຫຼ່ງຕິດຕັ້ງ
- [Copy](../../ui/Copy/)：ອົງປະກອບນຳທາງ icon ແຊັບເຊື່ອມຕໍ່ (ມີ ຟອງສັນຍານ ແລະ ອັດຕະໂນມັດຄືນຕັ້ງ)
- [I18n](../../ui/I18n/)：ນຳທາງປ່ຽນພາສາຫຼາຍຊະນິດ ແລະ ຊ່ອງເລືອກແບບ scroll ວິກເຕີ
- [Input](../../ui/Input/)：ເຫຼັງປ້ອນຂໍ້ມູນ glass ຈາວ ຕາຕິດປ່ຽນ (ຮອງຮັບ RTL ແລະ ສະຖານະຜິດພາດ)
- [Menu](../../ui/Menu/)：ເມນູນຳທາງຮາງຂ້າງແບບ glass ທຸມ
- [Nav](../../ui/Nav/)：ໂຄ້ງນຳທາງສະບາຍລອຍເຊື່ອມສະແດງ
- [NavMenu](../../ui/NavMenu/)：ໂຄ້ງນຳທາງສະແດງແບບ responsive ແລະ ເມນູຊັບ mobile
- [Pop](../../ui/Pop/)：ອົງປະກອບຟອງສັນຍານລອຍ glass ທີ່ປອມ
- [Scroll](../../ui/Scroll/)：ຕົວທຸລະກອບ scroll ບາງແບບ overlay ວິກເຕີ ທີ່ປອມ
- [Search](../../ui/Search/)：ອົງປະກອບຄົ້ນຫາແບບ command ສາກົນ (ຮອງຮັບປ່ຽນພາສາບໍ່ຕ້ອງ refresh)
- [Select](../../ui/Select/)：ຊ່ອງເລືອກແບບ glass ຈາວ ລົງ (ຮອງຮັບ refresh ຕົວເລືອກແບບ dynamic)
- [Side](../../ui/Side/)：ເນື້ອຫາຊັບ glass ທຸມ ລາກເດືອກຈາກຊ້າຍ-ຂວາ
- [Tab](../../ui/Tab/)：ອົງປະກອບປ່ຽນແທັກ (ຮອງຮັບແກວ່ບໍ່ມີເສັ້ນ, ແກ່ງແທັກ ແລະ ເກັບທາງຍາວ)
- [Timeline](../../ui/Timeline/)：ຂ້າງ timeline ບລັອກແບບຈຳກັນຕາມປີ ແລະ ຊັບ mobile
- [Toast](../../ui/Toast/)：ໂຄ້ງແຈ້ງຂໍ້ຄວາມແບບຊ້ອນສະຕັກ ທີ່ປອມ (ຮອງຮັບສະຖານະທຳມະດາ ແລະ ຜິດພາດ)
- [Toc](../../ui/Toc/)：ເນື້ອຫາແບບລອຍ ຕາຕິດລາຍການທີ່ກາຍເປັນສີເຫຼັງເມື່ອ scroll ພາກ

### ແຜນຖ້ວນ ແລະ ຕັ້ງແຜນ

- [Code](../../ui/Code/)：ຕົວທຸລະກອບສະແດງ code ສີເປັນ (ມີ ແຊັບເຊື່ອມຕໍ່)
- [H1](../../ui/H1/)：ເກົ້າຫົວ ຂຶ້ນສີກາລັບ ທີ່ໄດ້ຖືກຕັ້ງໃນແກນກາງ
- [Md](../../ui/Md/)：ອົງປະກອບກຽມ Markdown ທີ່ປອມ ແລະ ມີຄວາມປອດໄພ (ມີນຳທາງເຊື່ອມຕໍ່ code block ທີ່ໄດ້ຖືກເກັບຄຸ້ມ)
- [O](../../ui/O/)：ເກົ້າຫົວພາກແບບວົງມຸມສີຟ້າ

### ເຄື່ອງມື JS ທາງດຽວ

- [key](../../ui/key/)：ວິເຄາະສະຖານະປ້ອນ keyboard ແລະ ຕັດຕອນ trigger ສໍາລັບການເຂົ້າເຖິງ
- [lazyMount](../../ui/lazyMount/)：ລະບົບ mount ໄວ ຜ່ານ cross-viewport ສໍາລັບ demo ຫຼື ໂມດູນທີ່ໃຊ້ຂັ້ນຕອນຫຼາຍ
- [link](../../ui/link/)：ຕັດຕອນ link ທີ່ມີດາວດຽວກັນ ແລະ ຕັ້ງໂທດ link ຈາກພາຍນອກດ້ວຍ `_blank`
- [markdown](../../ui/markdown/)：ລະບົບຕີວິເຄາະ Markdown ແບບ state machine ທີ່ບໍ່ໃຊ້ regex ແລະ ຕົວກັ້ນສຸກ
- [math](../../ui/math/)：ລະບົບ compile TeX ເປັນ MathML ແບບບໍ່ໃຊ້ regex ແລະ ເກັບຄຸ້ມຕາມຕ້ອງການ
- [outTap](../../ui/outTap/)：ລະບົບເຫຼົ່າ click ອອກຈາກ element
- [pjax](../../ui/pjax/)：ລະບົບປ່ຽນບໍລິເວນຫຼັກແບບແປ້ນ ທີ່ບໍ່ຕ້ອງ refresh ເຫຼັງໜ້າທັງໝົດ
- [rx](../../ui/rx/)：ຕົວທຸລະກອບຄ່າ reactive ແບບບໍ່ມີປະໂຫຍດ ແລະ ລະບົບສະໜາມ
- [scrollHide](../../ui/scrollHide/)：ຕັດຕອນ scroll ລົງເພື່ອເຊັດ ແລະ scroll ເທິງເພື່ອສະແດງ
- [scrollSpy](../../ui/scrollSpy/)：ລະບົບເຫຼົ່າ scroll ຕຳແໜ່ງຫົວຂໍ້ຂອງດອກຟ້າ
- [store](../../ui/store/)：ລະບົບປ່ອຍ/ເອີ້ນຄ່າ key-value ແບບເກັບທາງຍາວບ້ານ

## ການທົດສອບ ແລະ ການກວດກາ

ທີ່ root ຂອງ repo, ປັດໜາ `bun test` ສາມາດປັດໜາ ຕັກເທດ ທຸກຢ່າງ, ໃສ່ໃນ:

- ປັບແປ `$i18n` ຕອນ compile, ສະແກນ dependency, ຕັດແຍກພົດໃນ `demo/` ແລະ ກວດ `.nt`
- runtime ຂອງອົງປະກອບ headless, ລະບົບຕີວິເຄາະ Markdown/MathML ທີ່ບໍ່ໃຊ້ regex ແລະ ປ່ຽນພາສາຫຼາຍຊະນິດແບບ real-time
- ລະບົບຖັງແບບ 2 ຂັ້ນ (`dl` -> `pub` -> `add`), CLI ການປັບປຸງ ແລະ ລະບົບຖັງເວັບສະຖາບັນ

## ແປງຕັ້ງ translation

ເມື່ອປັດໜາ `webc tran` ຫຼື ຕັ້ງ `--tran` ໃນ command ທີ່ຖັງ, ຈະແປ `.nt` ພົດ ແລະ ດອກຟ້າ ຜ່ານ [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

ຕົວຢ່າງ [i18n.nt](../../i18n.nt) ທີ່ root ຂອງ repo:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`：glob ຂອງ folder ທີ່ຕ້ອງສະແກນແປ
- `from`：code ຂອງພາສາເບື້ອງ
- `to`：ລາຍການ code ຂອງພາສາເປັນປະເດດ, ເມື່ອບໍ່ຕັ້ງ ຈະແປໄປຫາທຸກພາສາເປັນປະເດດໃນ tool

ຄຳອະທິບາຍ interface ຂອງຫຼາຍ sub-package ແລະ ລາຍການ parameter ທຸກຢ່າງຂອງ CLI ເຫັນໃນ [CLI ດອກຟ້າ](../../pkg/cli/i18n/zh/README.md).
