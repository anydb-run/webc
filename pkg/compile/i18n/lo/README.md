# @webc.site/compile

ຊຸດເຄື່ອງມືສຳລັບການແກ້ໄຂໄຟລ໌ຝັ່ງໜ້າໃນຊ່ວງເວລາແກ້ໄຂ ໂດຍອີງໃສ່ [oxc-parser](https://www.npmjs.com/package/oxc-parser) ແລະ [magic-string](https://www.npmjs.com/package/magic-string).

ດຳເນີນງານການແກ້ໄຂສາມຫຼັກໃຫ້ສຳເລັດ: ຂຽນ `$i18n` ທີ່ຢູ່ໃນສ່ວນປະກອບຄືນໃໝ່, ກວດສອບ ແລະ ປະກອບຂໍ້ມູນການແປ `.nt` ໃຫ້ເປັນຊຸດພາສາແບບກະທັດຮັດ, ສະແກນການອາໄສຂອງໂພກແບບສຳພັດ ແລະ ໂພກຂອງບຸກຄົນທີສາມໃນຊຸດຊອບແວແຫຼ່ງທີ່.

## ໃຊ້ງານ

ການສະແດງຕົວຢ່າງມາຈາກ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

```js
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nTransform } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/deps.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

const SRC =
  "import { $i18n } from '@webc.site/i18n'\n" +
  "import { $txt } from '../dom/_.js'\n" +
  "import helper from './helper.js'\n\n" +
  'export default (el, name) =>\n' +
  '  $i18n((hello) => {\n' +
  '    $txt(el, hello(name) + helper())\n' +
  '  })\n'

// ປ່ຽນຟັງຊັນ callback $i18n ໃຫ້ເປັນການເຂົ້າເຖິງດັດຊະນີຂອງອາເຣ ໃນຮອບການຜະລິດ ແລະ ສ້າງ source map ອອກມາ
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// ດຶງເອົາເສັ້ນທາງໂມດູນສຳພັດຂອງຊອບແວແຫຼ່ງທີ່ ແລະ ຊື່ໂປຣແຈມ npm ຂອງບຸກຄົນທີສາມ
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// ກວດສອບ ແລະ ສ້າງຊຸດພາສາ Web ESM
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    ສະບາຍດີ, $[name]\n
  )
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/en/_.nt'),
    'hello: Hello, $[name]\n'
  )

  await checkNt({ dir_li: ['ui'], cwd: work_dir, from_lang: 'zh' })
  const web_res = await compileNt({
    dir_li: ['ui'],
    cwd: work_dir,
    from_lang: 'zh'
  })

  console.log(
    'web assets:',
    web_res.asset_li.map((a) => a.filename)
  )
} finally {
  rmSync(work_dir, { recursive: true, force: true })
}
```

## ສ່ວນຕໍ່ໂຕ

### i18nTransform

ສົ່ງອອກຈາກຈຸດເຂົ້າໂດຍປົກກະຕິຂອງ `@webc.site/compile`, ລາຍລະອຽດຊັບສັນ `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`：

- ປ່ຽນການນຳເຂົ້າ ແລະ ການເອີ້ນໃຊ້ `$i18n` ຈາກ `@webc.site/i18n` ໃຫ້ເປັນ `i18nReg` (ໂໝດຜະລິດ) ຫຼື `i18nDev` (ໂໝດພັດທະນາ)
- ກວດສອບວ່າ callback ຕ້ອງເປັນ arrow function ແລະ ຕົວຕົງພາຣາມິເຕີທັງໝົດຕ້ອງເປັນ identifier ງັດ, ປ່ຽນຂໍ້ມູນອ້າງອີງພາຣາມິເຕີທີ່ບໍ່ຖືກບັງໃນ scope chain ໃຫ້ປອດໄພ (ສະໜັບສະໜູນການຂະຫຍາຍ property ໃນຮູບແບບຫຍໍ້ຂອງ object ເຊັ່ນ `{ hello }` -> `{ hello: _l[0] }`)
- ສົ່ງຄືນ `{ code, map, changed }`; ຖ້າບໍ່ມີການອ້າງອີງ `$i18n` ໃຫ້ສົ່ງຄືນ `changed: false` ຕາມດັ່ງເດີມ

### ການປ່ຽນຮູບແລະຫໍ່ປະກອບສ່ວນແບບເອກະລາດ

ສົ່ງອອກຈາກຈຸດເຂົ້າໂດຍປົກກະຕິຂອງ `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`：ຂຽນ `$i18n(...)` ໃໝ່ໃຫ້ເປັນການເອີ້ນໃນ ESM runtime ທີ່ເປັນເອກະລາດ `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`：ປ່ຽນແປງ `cssLoad` ແລະການນຳເຂົ້າແບບສຳພັດ `../` ໃນຜົນຜະລິດຂັ້ນຕອນທີໜຶ່ງໃຫ້ເປັນໂຄງສ້າງໄດເຣັກທໍຣີຫຼັກຂອງການເຜີຍແຜ່, ເພີ່ມ CSS ທີ່ບີບອັດ ແລະການອ້າງອີງ `./svg/<hash>.js` ທີ່ໄດ້ຜ່ານການລຶບຂໍ້ມູນຊ້ຳ, ພ້ອມທັງປ່ຽນທາງໄປຫາ `./i18n/<comp>/`

### ການອ່ານເຄື່ອງມື ແລະ ເວີຊັນ

ນຳເຂົ້າຈາກ `@webc.site/compile/fs.js`:

- `posNorm(path_str)`：ປ່ຽນເປັນເສັ້ນທາງ POSIX ໃຊ້ສັນຍາລັກ / ຢ່າງເປັນເອກະພາບ
- `realDir(path_str)`：ເສັ້ນທາງໂຟລເດີແທ້ຈິງຫຼັງຈາກແກ້ໄຂ symbolic link ແລະປັບປຸງ
- `isDir(path_str)`：ກວດສອບວ່າເສັ້ນທາງມີຢູ່ແລະເປັນໂຟລເດີຫຼືບໍ່
- `sha(input, len = 12, enc = 'base64url')`：ຄຳນວນ SHA-256 ຫຍໍ້ (truncated digest)
- `csvSplit(li)`：ແຍກລາຍການພາລາມິເຕີທີ່ແຍກດ້ວຍຈຸລະ ແລ້ວກຳຈັດຄ່າຊ້ຳ ແລະ ຄ່າຫວ່າງ
- `pkgVerRead(dir, fallback = '0.1.0')`：ອ່ານເວີຊັນຈາກ `package.json` ໃນໄດເຣັກທໍີເປົ້າໝາຍ

### compileNt

ນຳເຂົ້າຈາກ `@webc.site/compile/nt.js`, ສະແກນຂໍ້ຄວາມ `i18n/<ພາສາ>/_.nt` ໃນໂຟລເດີທີ່ກຳນົດ ແລະ ເຊົ່າໂຄມປາຍເລີ່ມເປັນຊຸດພາສາດ້ວຍ [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) ແລະ [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- ຮັບການຕັ້ງຄ່າ `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- ສົ່ງອອກ array ແບບ export ເປັນ default ແລະ ໂມດູນ arrow function ແບບ ESM, ປະກອບ HTML escape ແບບງ່າຍສຸດຕາມຄວາມຈຳເປັນ; ທຸກໆ item ໃນ `manifest` ຈະບັນທຶກ `lang_li` ຮ່ວມນຳ
- ໃນໂໝດ dev ຫຼື `demo_only` ຈະສົ່ງອອກ component / demo ແຍກຕ່າງຫາກຕາມຮູບແບບ `<comp_key>/<lang>.js`; ໃນໂໝດ prod ຈະລວບລວມ component ເຫຼັ້ມຕາມພາສາ ແລະ ໃຊ້ SHA-256 12 ຕົວທຳອິດແບບ base64url ເປັນຊື່ໄຟລ໌, ຖ້າຂໍ້ມູນບໍ່ພຽງພໍ ຈະໃຊ້ພາສາແຫຼ່ງທີ່ມາເພື່ອເຕີມໂດຍອັດຕະໂນມັດ ແລະ ບັນທຶກໄວ້ໃນ `diag_li`
- ສົ່ງຄືນ `{ manifest, asset_li, diag_li }`

### checkNt

ນຳເຂົ້າຈາກ `@webc.site/compile/nt.js`, ດຳເນີນການກວດສອບໂຄງສ້າງຄົງທີ່ ແລະ ການກວດສອບໄວຍາກອນລ່ວງໜ້າ:

- ຍອມຮັບການຕັ້ງຄ່າ `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- ບັງຄັບໃຫ້ໃນແຕ່ລະໄດເຣັກທໍີຂອງແຕ່ລະພາສາມີໄຟລ໌ `_.nt` ໄດ້ພຽງໜຶ່ງໄຟລ໌ເທົ່ານັ້ນ, ຊື່ຄีย์ຕ້ອງເປັນໄປຕາມກົດເກນຂອງໄອເດັນຕິໄຟເອີ ແລະ ຄ່າທີ່ອະນຸຍາດມີພຽງສະຕຣິງ ຫຼື ອາເຣຂອງສະຕຣິງເທົ່ານັ້ນ, ພ້ອມທັງກວດສອບຄວາມຖືກຕ້ອງຂອງຊ່ອງຕົວແປ [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### ການສະແກນ ແລະ ກວດກາສິ່ງທີ່ຕ້ອງອາໄສ

ນຳເຂົ້າຈາກ `@webc.site/compile/deps.js`:

- `importScan(code, file_path = 'input.js')`：ວິເຄາະ `import` ແບບຄົງທີ່ ແລະ `import()` ແບບໄດນາມິກໃນຮູບຕົວລະຄອນ, ສົ່ງຄືນ `{ rel_li, pkg_li }`, ກຳຈັດຄ່າຊ້ຳ ແລະ ຕັດ `node:` ແລະ `bun:` ອອກໂດຍອັດຕະໂນມັດ
- `bareImportFind(out_dir, skip_name = '')`：ສະແກນ `.js` ຜົນການ build ແບບເລືອກເຊື່ອມຕໍ່, ສົ່ງຄືນ `[rel, pkg_li]` ຂອງ bare npm package ທຳອິດທີ່ຍັງຄົງມີ (ຖ້າກຳຈັດໝົດຈະສົ່ງຄືນ `null`)

### ລະຫັດຂໍ້ຜິດພາດ ແລະ ຄ່າຄົງທີ່

ນຳເຂົ້າຈາກ `@webc.site/compile/const.js`:

- ລະຫັດຂໍ້ຜິດພາດແບບຕົວເລກ: `ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- ຄ່າຄົງທີ່ຂອງໂໝດ: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`
