# @webc.site/compile

ໃຊ້ OXC ຕົວແປ JS, ໃຊ້ eslint-scope ຄົ້ນພົບ import bindings, ແລະໃຊ້ MagicString ປັບແກ້ source code ແລະ ສ້າງ source map.

ດຳເນີນງານການແກ້ໄຂສາມຫຼັກໃຫ້ສຳເລັດ: ຂຽນ `$i18n` ທີ່ຢູ່ໃນສ່ວນປະກອບຄືນໃໝ່, ກວດສອບ ແລະ ປະກອບຂໍ້ມູນການແປ `.nt` ໃຫ້ເປັນຊຸດພາສາແບບກະທັດຮັດ, ສະແກນການອາໄສຂອງໂພກແບບສຳພັດ ແລະ ໂພກຂອງບຸກຄົນທີສາມໃນຊຸດຊອບແວແຫຼ່ງທີ່.

## ໃຊ້ງານ

ການສະແດງຕົວຢ່າງມາຈາກ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

```js
import { mkdirSync, mkdtempDisposableSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nFile } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/dep_li.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-compile-'))
const cwd = tmp.path,
  dir = join(cwd, 'ui/Demo'),
  file = join(dir, '_.js'),
  src =
    "import { $i18n } from '../$i18n/_.js'\n" +
    'export default (el, name) => $i18n(hello => { el.textContent = hello(name) })'

for (const [lang, text] of [
  ['zh', 'ສະບາຍດີ,'],
  ['en', 'Hello, ']
]) {
  const folder = join(dir, 'i18n', lang)
  mkdirSync(folder, { recursive: true })
  writeFileSync(join(folder, '_.nt'), 'hello: ' + text + '$[name]\n')
}

await checkNt(['ui'], cwd)
const { manifest, asset_li } = await compileNt(['ui'], { cwd }),
  { code } = await i18nFile(src, file, cwd, 'zh', { mode: 'prod', manifest })

console.log(code, importScan(code, file))
console.log(asset_li.map(({ filename }) => filename))
```

## ສ່ວນຕໍ່ໂຕ

### i18nFile

ນຳເຂົ້າຈາກ `@webc.site/compile`. ແຜງປະຈະຄົ້ນພົບການນຳເຂົ້າ `$i18n` ດ້ວຍ relative import ຈາກ `$i18n/_.js`, ຮອງຮັບ import alias. parameter ຫຼື local variable ທີ່ມີຊື່ເທົ່າກັນໃນ inner function ຈະຢູ່ຄືເກົ່າ. macro ຈະສາມາດໃຊ້ໄດ້ພຽງແຕ່ດ້ວຍກ່າວໂດຍກົງ, ຈັບຮັບ arrow function ໜຶ່ງ. ຕັ້ງຄ່າ macro ໃຫ້ຕົວປ່ຽນອື່ນ, ສົ່ງ arguments ຫຼາຍກວ່າໜຶ່ງ, ຫຼືໃຊ້ destructuring formal params ຈະເກີດ `ERR_MACRO_ARG`. ຊື່ parameter ຕ້ອງມີຢູ່ໃນ source dictionary.

- `code` ຂອງ `i18nFile(code, file_path, root, from_lang, options)` ແມ່ນ source code ຂອງ module, `file_path` ແມ່ນ absolute path ຂອງ module, `root` ແມ່ນ root directory ຂອງ component, `from_lang` ແມ່ນ source language. `options` ປະກອບມີ `mode`, `manifest` ແລະ `demo_manifest`, ໂດຍ `mode` ສາມາດເປັນ `dev`, `prod` ຫຼື `comp`, ແລະສອງຢ່າງສຸດທ້າຍແມ່ນ manifests ທີ່ `compileNt` ສ້າງ. ຖ້າບໍ່ມີ macro imports ຈະກັບຄືນ `undefined`, ຜູ້ກ່າວຈະຮັກສາ code ດັ້ງເດີມ. ຫລັງຈາກກົງ macro ແລ້ວຈະກັບຄືນ `{ code, map }`, ໃນ standalone component mode `comp` ຈະບໍ່ສ້າງ source map, `map` ຈະເປັນ `null`.
- ແຜງປະຈະຄົ້ນ source dictionary ໂດຍເລື່ອນຂຶ້ນຈາກ module ທີ່ຢູ່ປັດຈຸບັນ, ຈົນເຖິງ `demo/` ຫຼື project root directory. component entry ແລະ helper modules ທີ່ຢູ່ໃນ subdirectory ຈະໃຊ້ກົດແບບດຽວກັນ.
- ໃນ dev mode `dev` ຈະໃຊ້ source dictionary ກວດສອບ key names ໂດຍກົງ, destruct ຕາມ key names, ແລະນຳເຂົ້າ `i18nDev` ຈາກ `$i18n/dev.js` ອັດຕະໂນມັດ. hot update ສາມາດປັບລຳດັບຂອງ entries ໄດ້. `devLangCode` ຈະ compile ເພົຍ component ແລະ ຂາວທີ່ຂໍເທົ່ານັ້ນ.
- production callbacks ຈະ destruct ຕາມ numeric indices ຂອງ source dictionary. ຖ້າ index ຂອງ `copy` ແມ່ນ 0, `failed` ແມ່ນ 2, callback `(failed, copy) => …` ຈະຖືກ compile ເປັນ `({2:failed,0:copy}) => …`.
- ໃນ prod mode `prod` ຈະສ້າງ `i18nReg` ຕາມ `manifest`, ແລະສ້າງ `i18nDemo` ສຳລັບ online demo ຕາມ `demo_manifest`. ໃນ standalone component mode `comp` ຈະໃຊ້ `i18nComp(import.meta.url, …)` ເພື່ອກຳນົດສະຖານທີ່ language pack ຂອງ component ໂດຍຕົນເອງ.

ຟັງຊັນຊ່ວຍແກ່ການແປພາສາທີ່ນຳເຂົ້າຈາກ `@webc.site/compile/intl/compile.js`:

- `devLangCode(comp_dir, from_lang, lang)`: ວ່າຍ source dictionary ແລະ entries ຂອງຂາວທີ່ກຳນົດຂອງ component, ກັບຄືນ source code ຂອງ language pack module ໃນ dev mode. ຖ້າຂາວເປົ້າໝາຍບໍ່ມີ, ຈະໃຊ້ source language ເປັນ fallback.
- `compRead(dir, from_lang)`: ວ່າຍທຸກຂາວຂອງ component, ກັບຄືນ `{ keys, lang_li, fb_li, lang_map }`, ຖ້າບໍ່ມີ source dictionary ຈະກັບຄືນ `undefined`. `keys` ແມ່ນ mapping ຈາກ key names ໄປ numeric indices, `lang_map` ແມ່ນ mapping ຈາກຂາວໄປ dictionary object.

### ການປະກາດ component ແຍກ

`webc dl` ຈະວ່າຍ source dictionary ຂອງແຕ່ລະ component ດ້ວຍຕົນເອງ, ນຳໃຊ້ `compAssets` ສ້າງ language pack, ຊ່ວຍຫ່ງໄດ້ຈາກ recursive scanning ແລະ ບໍ່ໃຫ້ entries ຂອງ subdirectory ຜົນເຂົ້າມາ.

ນຳເຂົ້າ `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])` ຈາກ `@webc.site/compile/pub.js`. `code` ແມ່ນ source code ຂອງ module ທີ່ຈະປະກາດ, `comp` ແມ່ນຊື່ component, ຖ້າບໍ່ບອກຈະບໍລິການແບບ shared block, `min_css` ແມ່ນ style text ທີ່ຈະ inline ໃນ `cssLoad` call, `svg_hash_li` ແມ່ນລາຍການ shared SVG hash ທີ່ຕ້ອງນຳເຂົ້າໃນ module header. ຟູງຊັນຈະກັບຄືນ source code string ທີ່ຖືກປັບແກ້ແລ້ວ, ຈະປ່ຽນ relative paths ຂອງ download version ເປັນ CDN paths, ນຳ CSS ແລະ shared SVG ຕິດແທນ, ແລະ ບັນຈຸ `i18nComp` import call ໄປຫາ `./i18n/<comp>/`.

ການຕັ້ງຄ່າລ່ວງໜ້າສາກົນຂອງສ່ວນປະກອບຖືກເກັບໄວ້ໃນ `default.js` ໃນໄຟເດີວທໍຣີດຽວກັນ. `webc dl` ຈະຮັກສາຊອບແວແຫຼ່ງທີ່ສາມາດແກ້ໄຂໄດ້ ແລະ ເກັບກຳຂໍ້ຂາດຂອງມັນ, `webc pub` ຈະເຜີຍແຜ່ຈຸດເຂົ້າເປັນ `ຊື່ສ່ວນປະກອບ.default.js`, ແລະ ຂຽນແປງການນຳເຂົ້າແບບສຳພັດໄປຍັງ `./_.js` ແລະ ສ່ວນປະກອບອື່ນໆໄປພ້ອມກັນ.

### ເຄື່ອງມືຈັດການໄຟລ໌ ແລະ ແບບຂໍ້ມູນ

ນຳເຂົ້າຈາກ `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: ປ່ຽນເປັນເສັ້ນທາງ POSIX ທີ່ໃຊ້ແຖວທະແຍງໜ້າຢ່າງເປັນເອກະພາບ, ຖ້າສາຍວ່າງຈະສົ່ງຄືນ `'.'`.
- `realDir(path_str)`: ແກ້ໄຂ ແລະ ປັບປຸງເສັ້ນທາງໄຟເດີວທໍຣີຈິງຫຼັງຈາກແກ້ໄຂ symbolic link, ຖ້າເສັ້ນທາງບໍ່ມີຢູ່ຈະສົ່ງຄືນເສັ້ນທາງສຳບູນທີ່ໄດ້ແກ້ໄຂແລ້ວ.
- `isDir(path_str)`: ກວດສອບວ່າເສັ້ນທາງມີຢູ່ ແລະ ເປັນໄຟເດີວທໍຣີຫຼືບໍ່.
- `isPathIn(parent, child)`: ກວດສອບວ່າ `child` ຢູ່ພາຍໃນ `parent` ຫຼື ເປັນໄຟເດີວທໍຣີດຽວກັນກັບ `parent` ຫຼືບໍ່.
- `dirClean(dir)`: ລຶບໄຟເດີວທໍຣີໂດຍຜ່ານການເຮັດຊ້ຳ ແລ້ວສ້າງໄຟເດີວທໍຣີວ່າງຂຶ້ນໃໝ່.
- `fileCopy(src, dst)`: ສ້າງໄຟເດີວທໍຣີແມ່ຂອງຜູ້ຮັບ ແລະ ປະກອບໄຟລ໌.
- `sha(input, len = 12, enc = 'base64url')`: ຄຳນວນຄ່າຫຍໍ້ SHA-256 ທີ່ຖືກຕັດໃຫ້ສັ້ນລົງ.
- `csvSplit(li = [])`: ແຍກລາຍການພາຍໃນລາຍການພາລາມິເຕີທີ່ແຍກດ້ວຍຈຸລະພາກ ແລະ ກຳຈັດຄ່າຊ້ຳ ແລະ ຄ່າວ່າງ.
- `pkgVerRead(dir, fallback = '0.1.0')`: ອ່ານເວີຊັນຈາກ `package.json` ໃນໄຟເດີວທໍຣີເປົ້າໝາຍ.

ນຳເຂົ້າ `attrEsc(val)`, `htmlEsc(val)` ແລະ `xmlEsc(val)` ຈາກ `@webc.site/compile/escape.js`, ໃຊ້ສຳລັບການ escape ຄ່າ attribute, ຂໍ້ຄວາມ HTML ແລະ ຂໍ້ຄວາມ XML ຕາມລຳດັບ. ທັງສາມຟັງຊັນຈະ escape `&`, `<`, `>` ແລະ `"`, ສ່ວນສອງຟັງຊັນຫຼັງຈະ escape ອັກຂະຫຼະນຳໜ້າຄຳເວົ້າດ່ຽວເປັນ `&#39;` ແລະ `&apos;` ຕາມລຳດັບ.

ຈາກ `@webc.site/compile/type.js` ນຳເຂົ້າຟັງຊັນກວດສອບປະເພດ `isStr(val)`, `isArr(val)`, `isBuf(val)` ແລະ `isObj(val)`. ພວກມັນກວດສອບປະເພດພື້ນຖານຕາມ constructor ແລະບໍ່ໃຊ້ `typeof` ຫຼືການກວດສອບຂ້າມ realm.

### ເຄື່ອງມືສະແກນ ແລະ AST

ນຳເຂົ້າຈາກ `@webc.site/compile/scan.js`:

- `dirSubList(dir)`：ກັບຄືນລາຍຊື່ຊື່ຂອງແຟ້ກຍ່ອຍໃນແຟ້ກ, ຈັດຕາມຊື່, ຫຼີກເວັ້ນອາສັງຫານທີ່ຊື່ເລີ່ມດ້ວຍຈຸດ.
- `walkFiles(dir, skip_name = '')`：ວິເຄາະແບບອ້າງອີງ ກັບຄືນເທັດຖາບຟາຍທັງໝົດໃນແຟ້ກ, ສາມາດຫຼີກເວັ້ນອາສັງຫານລະດັບເທິທີ່ຊັດກັບຊື່ທີ່ກຳນົດໄວ້ໄດ້.
- `compScan(ui_root)`：ວິເຄາະແຟ້ກໂຄມໂພນທີ່ມີ `_.js` ຫຼື `_.styl`, ກັບຄືນລາຍຊື່ `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }`.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`：ລວມລະຫັດພາສາຈາກໂຄມໂພນ ແລະ ແຟ້ກເພີ່ມ, ກັບຄືນລາຍຊື່ທີ່ຈັດ ແລະ ຕັດຊ້ອນ. `comp_li` ສາມາດນຳໃຊ້ຜົນຂອງ `compScan` ທີ່ມີຢູ່ແລ້ວໄດ້.

ນຳເຂົ້າຈາກ `@webc.site/compile/ast.js`：

- `jsParse(code, file_path = 'input.js', range = false)`：ໃຊ້ oxc ວິເຄາະ ESM, ກັບຄືນ AST ຂອງໂປຣແກຣມ, ຕັ້ງ `[ERR_MACRO_ARG, file_path, message]` ເມື່ອມີຂໍ້ຜິດພາດສຳນວນ.
- `astVisit(program, handlers)`：ເດີນທາງ AST ໂດຍ oxc `Visitor`, `handlers` ໃຊ້ປະເພດໂຊກເປັນຄວັນ.

### compileNt

ນຳເຂົ້າ `compileNt` ແລະ `checkNt` ຈາກ `@webc.site/compile/nt.js`. ລາຍຊື່ແຟ້ກໄວ້ໃນປ້າຍໂທດຕ່ຳສຸດ. ແຕ່ລະຄັ້ງທີ່ເອີ້ນຈະອ່ານການຕັ້ງຄ່າຢ່າງເອກະລາດ, ສາມາດເຄຼມພິນແບບຂະໜານໄດ້.

`await compileNt(dir_li, options)` ວິເຄາະຄຳທ້ອງ `i18n/<ພາສາ>/_.nt` ໃນແຟ້ກທີ່ກຳນົດ ແລະ ເຄຼມພິນເປັນແປກພາສາ ຜ່ານ [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) ແລະ [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)：

- ສາມາດຫຼີກ `options` ໄດ້. `cwd` ໂດຍອັດຕະໂນມັດເອົາແຟ້ກເຮັດວຽກປັດຈຸບັນ, `from_lang` ໂດຍອັດຕະໂນມັດເປັນ `zh`, `mode` ໂດຍອັດຕະໂນມັດເປັນ `prod`, `suffix` ໂດຍອັດຕະໂນມັດເປັນ `.js`.
- `accept(dir)` ຕັດສິນວ່າຈະສະແກນ ກ່ອນເຂົ້າໄປໃນໄດເຣັກທອຣີ. ການສົ່ງ `dict_map` ເຂົ້າໄປສາມາດຮັກສາພົດຈະນານຸກົມທີ່ແກ້ໄຂແລ້ວໄວ້ຕາມໄດເຣັກທອຣີ ເພື່ອນຳໃຊ້ຄືນໃນການສ້າງຄັ້ງດຽວກັນ. ເວັບໄຊຕັ້ງຊື່ຊັບພະຍາກອນຕາມໄບຕ໌ສຸດທ້າຍ, ຕັ້ງ `suffix: null` ເພື່ອຂ້າມການຄິດໄລ່ hash ຂອງຊື່ໄຟລ໌ກາງ.
- ໂດຍອັດຕະໂນມັດຫຼີກ demo. ໃຊ້ `include_demo: true` ເພື່ອລວມ demo ເຂົ້າ, ຫຼື ໃຊ້ `demo_only: true` ເພື່ອເຄຼມພິນໄທ demo. ເມື່ອເຄຼມພິນໄທ demo ໃຫ້ຍອມຮັບທີ່ບໍ່ມີສຳນັດ demo, ກັບຄືນມານີເສດຝັງ ແລະ ລາຍຊື່ໂຮໄພທີ່ເປັນຝັງ. ໃນປະເພດອື່ນ ຖ້າບໍ່ພົບສຳນັດແຫຼ່ງຈະຕັ້ງຂໍ້ຜິດພາດ.
- ອອກ ESM ໂມດູລ, ເອກເສດ HTML ທຳໃຫ້ທັນຕາມຄວາມຈຳເປັນ. ແຕ່ລະໄຂ່ຂອງ `manifest` ມີເລກໂຄມໂພນ `id`, ການແປປະເພດຊື່ຫົວໜ່ວຍເປັນລະດັບລຳດັບ `keys` ແລະ ລາຍຊື່ພາສາ `lang_li`. ສຳນັດຮັກສາຫົວໜ່ວຍຂອງທຸກພາສາແຫຼ່ງ, ຈັດຕາມລຳດັບຂອງຟາຍເດີມ.
- `dev` ອອກຊຸດຂອງຫົວໜ່ວຍໃນແຕ່ລະໂຄມໂພນ, ສະໜັບສະໜູນການດຳເນີນແບບຮ້ອນ ແລະ ການຈັດຫາງໃໝ່ຂອງຄຳ. `comp` ອອກລາຍການທີ່ອ່ານຕາມລະດັບລຳດັບສຳລັບໂຄມໂພນເອກະລາດ ແລະ demo ເອັບລິນ. ແປກຟາຍຂອງທັງສອງແມ່ນ `<comp_key>/<lang>.js`.
- `prod` ລວມລາຍການໂຄມໂພນຫຼັກຕາມພາສາ ແລະ ໃຊ້ 12 ຕົວໜ່ວຍທຳອິດຂອງ SHA-256 base64url ເປັນຊື່ຟາຍ, ຄຳທີ່ບໍ່ມີຈະເຈືອຈາກພາສາແຫຼ່ງໂດຍອັດຕະໂນມັດ ແລະ ເກັບໄວ້ໃນ `diag_li`.
- ສົ່ງຄືນ `{ manifest, asset_li, diag_li }`

### checkNt

`await checkNt(dir_li, cwd, from_lang)` ກວດສອບສຳນັດຂອງໂຄມໂພນ ແລະ demo. ເມື່ອບໍ່ກຳນົດແຟ້ກເຮັດວຽກ ຈະໃຊ້ແຟ້ກປັດຈຸບັນ. ເມື່ອບໍ່ກຳນົດພາສາແຫຼ່ງ ຈະກວດສອບທັງໝົດ, ເມື່ອກຳນົດ ຈະກວດສອບພາສານັ້ນເທົ່ານັ້ນ.

- ບັງຄັບໃຫ້ໃນແຕ່ລະໄດເຣັກທໍີຂອງແຕ່ລະພາສາມີໄຟລ໌ `_.nt` ໄດ້ພຽງໜຶ່ງໄຟລ໌ເທົ່ານັ້ນ, ຊື່ຄีย์ຕ້ອງເປັນໄປຕາມກົດເກນຂອງໄອເດັນຕິໄຟເອີ ແລະ ຄ່າທີ່ອະນຸຍາດມີພຽງສະຕຣິງ ຫຼື ອາເຣຂອງສະຕຣິງເທົ່ານັ້ນ, ພ້ອມທັງກວດສອບຄວາມຖືກຕ້ອງຂອງຊ່ອງຕົວແປ [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### ການສະແກນ ແລະ ກວດກາສິ່ງທີ່ຕ້ອງອາໄສ

ນຳເຂົ້າຈາກ `@webc.site/compile/dep_li.js`：

- `specScan(code, file_path)` ສົ່ງຄືນເສັ້ນທາງສຳພັດ, ຊື່ໂມດູນເຕັມ, ມີ export ຫຼືບໍ່ ແລະມີ default export ຫຼືບໍ່, ຈຳແນກ static import, re-export ແລະ dynamic import ທີ່ໃຊ້ສະຕຣິງ ຫຼື template ທີ່ບໍ່ມີ interpolation.
- `importScan(code, file_path = 'input.js')`：ວິເຄາະ `import` ແບບຄົງທີ່ ແລະ `import()` ແບບໄດນາມິກໃນຮູບຕົວລະຄອນ, ສົ່ງຄືນ `{ rel_li, pkg_li }`, ກຳຈັດຄ່າຊ້ຳ ແລະ ຕັດ `node:` ແລະ `bun:` ອອກໂດຍອັດຕະໂນມັດ

ນຳເຂົ້າ `depGraph` ແລະ `depWalk` ຈາກ `@webc.site/compile/source.js`。

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` ລາຍການໄດເຣັກທໍຣີຮາກຂອງຄອມໂປເນັນພາຍໃນ ແລະ ພາຍນອກ. `alias_root` ແມ່ນໄດເຣັກທໍຣີທີ່ `@webc.site/ui/` ຊີ້ໄປ. ລິ້ງສັນຍາລັກຮັກສາເສັ້ນທາງໂລຈິກພາຍໃນໂປຣເຈັກ.
- `scan(file)` ຈະແຍກວິເຄາະໄຟລ໌ດຽວກັນພຽງຄັ້ງດຽວໃນແຕ່ລະການສ້າງ, ຮັກສາຂໍ້ມູນການອ້າງອີງ ແລະ ການສົ່ງອອກ, ແລະ ປ່ອຍຕົ້ນໄມ້ໄວຍາກອນ. `expand(spec, follow)` ສາມາດເພີ່ມໄຟລ໌ທີ່ກົງກັບໂມດູນສະເໝືອນ ແລະ ຊື່ແຝງຂອງເຟຣມເວີກ.
- `dependencies(dir, demo = false, entry_li = [])` ສະແກນໄດເຣັກທໍຣີ ແລະ ທາງເຂົ້າເພີ່ມເຕີມ, ສົ່ງຄືນແຜນທີ່ຈາກໄດເຣັກທໍຣີຄອມໂປເນັນໄປຫາເສັ້ນທາງກາງ. ຄ່າເລີ່ມຕົ້ນຂ້າມໄດເຣັກທໍຣີສາທິດ, ແຕ່ໄຟລ໌ສາທິດທີ່ນຳເຂົ້າຢ່າງຊັດເຈນຍັງມີສ່ວນຮ່ວມໃນການກວດສອບ.
- `depWalk` ທຸກຄັ້ງທີ່ໄປຮອດໄດເຣັກທໍຣີໃໝ່, ຈະເອີ້ນ `check(dir, chain)`. ຜົນລັບຈະຖືກຈັດລຽງຕາມລຳດັບທີ່ການອ້າງອີງຢູ່ກ່ອນ. ການສະແກນຄອບຄຸມການນຳເຂົ້າແບບສະຖິດ, ການສົ່ງອອກຄືນ, ການນຳເຂົ້າແບບເຄື່ອນໄຫວ, ທີ່ຢູ່ຊັບພະຍາກອນ, ສະຕາຍ ແລະ ການລວມແມ່ແບບ. ການນຳເຂົ້າແບບເຄື່ອນໄຫວທີ່ບໍ່ແມ່ນລິເທີຣອລຕ້ອງໄດ້ຮັບການໝາຍຢ່າງຊັດເຈນວ່າເປັນການໂຫຼດໃນເວລາເຮັດວຽກ.

### ເຄືອຂອງໂຮໄພ SVG

- `@webc.site/compile/svgDataUrl.js` ອອກຢ່າງເປັນກົງກຳນົດ `svgDataUrl(source)`：ອັດແກ໊ວ ແລະ ຕົວເກັບຂອງ SVG ທຳມະດາ, ກັບຄືນທີ່ລັກສະນະ `data:image/svg+xml,` ທີ່ສາມາດຂຽນລົງ CSS ໄດ້ໂດຍກົງ. ເມື່ອມີຂໍ້ຄວາມ, CDATA ຫຼື ຕົວເກັບປະສົນ ຈະຮັກສາໂຄງສ້າງເດີມ.
- `@webc.site/compile/svgShare.js` ອອກຢ່າງເປັນກົງກຳນົດ `svgShare(css_map, share)`：`css_map` ແມ່ນການແປຂໍ້ມູນຈາກສັນຍາລັກໂຮໄພໄປຫາຕົວໜັງສີ CSS, `share(hash, definition, owner_set)` ຮັບ hash ຂອງການກຳນົດ SVG ທີ່ແບ່ງໃຊ້, ຂໍ້ມູນຂອງ `--w_<hash>` ແລະ ຂະໜາດຂອງສັນຍາລັກໂຮໄພທີ່ເປັນເຈົ້າ. ເມື່ອໃຊ້ຊ້ຳໃນໂຮໄພດຽວ ຈະຢູ່ໃນຟາຍແບບຟາຍຂອງຕົນ, ການກຳນົດທີ່ແບ່ງໃຊ້ຫຼາຍໂຮໄພ ຈະສົ່ງໄຫ່້ໃຫ້ callback ທຳການ, ເຟັງຊັນຈະຂຽນປ່ຽນ `css_map` ໃນບ່ອນດຽວ.

### ລະຫັດຂໍ້ຜິດພາດ ແລະ ຄ່າຄົງທີ່

ນຳເຂົ້າຈາກ `@webc.site/compile/const.js`:

- ລະຫັດຂໍ້ຜິດພາດແບບຕົວເລກ: `ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- ຄ່າຄົງທີ່ຂອງປະເພດ：`MODE_DEV`、`MODE_COMP`、`MODE_PROD`.
