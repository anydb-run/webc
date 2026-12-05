# webc

ກຽມການຈັດໂຄງອົງປະກອບແບບຟັງຊັນ ແລະ ຂະແໜງເຄື່ອງມື build ທີ່ແລ້ນຜ່ານ Web ແລະ Lynx ໂດຍບໍ່ມີ framework.

ແຕ່ລະອົງປະກອບເກັບ source code, ແບບແຜນ, ຄຳສັບຫຼາຍພາສາ ແລະ ເຂົ້າຕົວ preview ໃນໂຟເດີຣໂດດດ່ຽວ; ຂັ້ນຕອນ build ແນະນຳອອກຜະດິດ ESM ທີ່ບໍ່ຕ້ອງການ npm ທີ່ສາມາດໂດດເອົາມາປັບແປງໄດ້ ຫຼື `import` ຜ່ານ URL ໃນເອກະສານ.

ຕັ້ງ [oxc-parser](https://www.npmjs.com/package/oxc-parser) ໃນຂັ້ນຕອນ compile ເຮັດໃຫ້ແຕ່ກັນ `$i18n` ເປັນການເຂົ້າເຖິງພາກສ່ວນປັບບົດພາສາດ້ວຍ index ຕາມຕຳແໜ່ງ, ເວລາປ່ຽນພາສາ ພັດປັບຄຳສັບໃນ UI ໃນທີ່ ບໍ່ຕ້ອງໄປຊູຊັ້ນເອກະສານ.

ທີ່ຂັ້ນຕອນ develop ດູນຄຳສັບຕາມ ອົງປະກອບ ແລະ ເນັ້ນ hot update; ອຸປະກອນ release ທີ່ແຕກຕ່າງ ດູນຄຳສັບຕາມພາສາສຳລັບອົງປະກອບ; ບັນຍາກສະໜາມທັງໝົດ ຈັບຄວາມແໜ່ນພາສາເປັນ file ທີ່ມີ content hash, ສາມາດ upload ໄປ object storage ຫຼື ຈັດການໄປ local directory.

## ການຕິດຕັ້ງ

ຕິດຕັ້ງ command line tool ທັງໝົດ (ຕ້ອງຕິດຕັ້ງ [Bun](https://bun.sh/) ກ່ອນ):

```sh
bun i -g @webc.site/cli
```

## ການໃຊ້ງານ

ສ້າງອົງປະກອບ, ວາງສະໜາມສະແດງນຳໄປ preview, ການ build ຂັ້ນຕອນ ດູນອຸປະກອນອົງປະກອບ ແລະ ໂດດເອົາໄປ project ທີ່ໃຊ້ງານ:

```sh
# ສ້າງ ອົງປະກອບ scaffold ດູງໃໝ່
webc new Alert

# ວາງສະໜາມສະແດງ ທີ່ສະແດງ ອົງປະກອບ ທັງໝົດ preview
webc dev

# ວາງ ອົງປະກອບ ທຸກໂຕ ແທນຄວາມຮູ້ (ອາດເປີດ Lynx debug stream)
webc dev Copy --lynx

# ຂັ້ນຕອນ 1: build ອຸປະກອນອົງປະກອບ ທີ່ສາມາດອ່ານໄດ້ ທີ່ບໍ່ຕ້ອງການ npm ຈຳນວນສູນ ໄປ dist/dl
webc dl

# ຂັ້ນຕອນ 2: ຈາກ dist/dl build ອຸປະກອນ ຊັ້ນ 2 ສຳລັບ URL ທີ່ສາມາດເຂົ້າເຖິງ ແລະ ອຸປະກອນ npm release ໄປ dist/pub
webc pub

# ຈາກ CDN ຫຼື local directory ດູນອົງປະກອບ ແລະ ສິ່ງຕ້ອງການ ທີ່ບໍ່ຕ້ອງການ npm ຈຳນວນສູນ ໄປ src/ui (ບໍ່ປ່ຽນ package.json)
webc add Copy Toast -o src/ui

# build ສະໜາມທັງໝົດ production ວັດຖຸ ແລະ ພາກສ່ວນປັບບົດພາສາ content hash
webc build --target all
```

ຫຼືສາມາດ import ຜະດິດຂັ້ນຕອນ build ທີ່ 2 ຜ່ານ URL ໃນເອກະສານ ໃນ browser ຫຼື front-end code:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## ໂຄງສ້າງ ອຸປະກອນ

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): command line tool ທີ່ມີ scaffold, debug, translate, ການ build ຂັ້ນຕອນ, ດູນ npm ຈຳນວນສູນ ແລະ ການບັນຍາກສະໜາມທັງໝົດ
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): ອັດຕິເສດ compile `$i18n` AST, ຄວບຄຸມ import ສິ່ງຕ້ອງການ ແລະ ອັດຕິເສດ compile `.nt` ພາກສ່ວນປັບບົດພາສາ
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): ການຈັດການ state ຫຼາຍພາສາ, ລາຍການຄວບຄຸມ bus ທັງໝົດ ຕໍ່ instance, ການລາຍງານຜ່ານ tab ແລະ runtime loader ທີ່ 2 ຊ້າງ
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): plugin [Rsbuild](https://rsbuild.dev/) ທີ່ຈັດການ config ການ build [Lynx](https://lynxjs.org/) ແລະ Web ທັງໆ ແລະ display station middleware
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): ການປະຕິບັດ browser native node, ການຕັ້ງແບບ, ການຈັບ event, ບ້ານຕັ້ງ clipboard ແລະ primitive ອ່ານ virtual scrollbar
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): primitive ຕັ້ງຈັດການ node ທີ່ 2 ຊ້າງ ທີ່ຕັ້ງ Lynx Element PAPI ແລະ ການ bridge ທີ່ 2 thread ທີ່ main ແລະ background
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): ຕຶກລ້ອມ value container ແບບ pure function ທີ່ simple ແລະ primitive ສຳລັບ derive ແລະ subscribe

## ໂຟເດີຣ ອົງປະກອບ

ແຕ່ລະອົງປະກອບຢູ່ໃນ `ui/<ຊື່ອົງປະກອບ>/`, ມີທັງໝົດ ຫົວຂໍ້ runtime ແລະ ວັດຖຸ documentation:

- `_.js`: ເຂົ້າຕົວ ອົງປະກອບ, ຕັ້ງຂອບ `(dom, ...args) => unmount`
- `_.styl`: [Stylus](https://stylus-lang.com/) ແບບແຜນ, ຂຽນໃນ scope ຊື່ຫຼັກຂອງອົງປະກອບ, ບໍ່ `@import` ການໄປອົງປະກອບອື່ນ
- `i18n/<ພາສາ>/_.nt`: ຄຳສັບ key-value ທີ່ flat ຊັ້ນດຽວ, ເນັ້ນ [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) ການຕັ້ງ template
- `i18n/<ພາສາ>/README.md`: ວັດຖຸ ອະທິບາຍ ອົງປະກອບ, ຂໍ້ບົດຫົວຂໍ້ຂັ້ນຕອນ ໃຊ້ສຳລັບ display station index summary
- `demo/`: ເຂົ້າຕົວ preview ທີ່ແຕກຕ່າງ, ເວລາ build ອຸປະກອນ download ທີ່ແຕກຕ່າງ ຈະ auto ignore

## ອົງປະກອບ ທີ່ມີໄວ້

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): ອົງປະກອບ card ທີ່ມີ label ແລະ ຂໍ້ອະທິບາຍຫຼາຍແຖວ
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): ລູກສັບ copy ດຽວຄັ້ງ, ມີ state ປຶກປອງ ແລະ auto reset
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): ຊ່ອງຕັ້ງ language ເລື່ອນ
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): ອົງປະກອບ container ທີ່ມີ scrollbar ທີ່ເຕັມຕົນ ທີ່ແລ້ນຜ່ານ platform
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): ແຜນ tab ທີ່ປ່ຽນ state
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): ຄຳປຶກປອງ ເບື້ອງເທິງ, ເນັ້ນ auto close, ການແທນ queue ແລະ ການຊີ້ນ Esc ເພື່ອເປີດ

## ຕັ້ງ translation config

ຈັດການ `webc tran` ຫຼື ການໄປ build command ທີ່ມີ `--tran`, ແມ່ນວ່າ translate `.nt` ຄຳສັບ ແລະ documentation ຜ່ານ [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

ວັດຖຸ example `i18n.nt` ທີ່ root ຂອງ repo:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: ສະເກັນ ພາກສ່ວນ translate ໃນໂຟເດີຣ wildcard
- `from`: ໂຄດພາສາ ຕົ້ນ
- `to`: ລາຍການ ໂຄດພາສາ ມາດຕະຖານ, ຖ້າບໍ່ມີ ຈະ translate ໄປ ພາສາ ມາດຕະຖານ ທັງໝົດ ທີ່ມີໄວ້ໃນ tool

ລາຍລະອຽດ ການອະທິບາຍ interface ຂອງ ອຸປະກອນ ແຕ່ລະຕົ້ນ ແລະ ລາຍການ parameter ທີ່ສົມບູນ ຂອງ command line ເບິ່ງເຫຼືອ ທີ່ [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli) documentation.
