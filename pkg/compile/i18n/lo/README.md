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
  "import { $txt } from '@webc.site/web'\n" +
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

// ກວດສອບ ແລະ ສ້າງຊຸດພາສາ Web ESM ແລະ Lynx JSON ແຍກກັນ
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
      from_lang: 'zh',
      target: 'web'
    }),
    lynx_res = await compileNt({
      dir_li: ['ui'],
      cwd: work_dir,
      from_lang: 'zh',
      target: 'lynx'
    })

  console.log(
    'web assets:',
    web_res.asset_li.map((a) => a.filename)
  )
  console.log(
    'lynx assets:',
    lynx_res.asset_li.map((a) => a.filename)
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

### ເຄື່ອງມືຈັດການເສັ້ນທາງໄຟລ໌

ນຳເຂົ້າຈາກ `@webc.site/compile/fs.js`:

- `posNorm(path_str)`：ປ່ຽນເປັນເສັ້ນທາງ POSIX ໃຊ້ສັນຍາລັກ / ຢ່າງເປັນເອກະພາບ
- `realDir(path_str)`：ເສັ້ນທາງໂຟລເດີແທ້ຈິງຫຼັງຈາກແກ້ໄຂ symbolic link ແລະປັບປຸງ
- `isDir(path_str)`：ກວດສອບວ່າເສັ້ນທາງມີຢູ່ແລະເປັນໂຟລເດີຫຼືບໍ່

### compileNt

ນຳເຂົ້າຈາກ `@webc.site/compile/nt.js`, ສະແກນຂໍ້ຄວາມ `i18n/<ພາສາ>/_.nt` ໃນໂຟລເດີທີ່ກຳນົດ ແລະ ເຊົ່າໂຄມປາຍເລີ່ມເປັນຊຸດພາສາດ້ວຍ [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) ແລະ [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- ຮັບການຕັ້ງຄ່າ `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }`
- ສະໜັບສະໜູນ `target: 'web'` (ສົ່ງອອກ ESM array ແລະ arrow function module ໂດຍ default, ມີ HTML escaping ແບບງ່າຍດາຍຕາມຄວາມຈຳເປັນ) ແລະ `target: 'lynx'` (ສົ່ງອອກ JSON fragment array ແບບກະທັດຮັດ)
- ໃນໂໝດພັດທະນາ ສົ່ງອອກຊຸດສ່ວນປະກອບດຽວຕາມ `<comp_key>/<lang>.js`; ໃນໂໝດຜະລິດ ລວບລວມສ່ວນປະກອບທັງໝົດຕາມພາສາ ແລະ ໃຊ້ 12 ຕົວອັກສອນທຳອິດຂອງ SHA-256 ໃນຮູບແບບ base64url ເປັນຊື່ໄຟລ໌, ຂໍ້ຄວາມທີ່ຂາດຈະຖືກເຕີມດ້ວຍພາສາແຫຼ່ງໂດຍອັດຕະໂນມັດ ແລະ ບັນທຶກໄວ້ໃນ `diag_li`
- ສົ່ງຄືນ `{ manifest, asset_li, diag_li }`

### checkNt

ນຳເຂົ້າຈາກ `@webc.site/compile/nt.js`, ດຳເນີນການກວດສອບໂຄງສ້າງຄົງທີ່ ແລະ ການກວດສອບໄວຍາກອນລ່ວງໜ້າ:

- ຍອມຮັບການຕັ້ງຄ່າ `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- ບັງຄັບໃຫ້ໃນແຕ່ລະໄດເຣັກທໍີຂອງແຕ່ລະພາສາມີໄຟລ໌ `_.nt` ໄດ້ພຽງໜຶ່ງໄຟລ໌ເທົ່ານັ້ນ, ຊື່ຄีย์ຕ້ອງເປັນໄປຕາມກົດເກນຂອງໄອເດັນຕິໄຟເອີ ແລະ ຄ່າທີ່ອະນຸຍາດມີພຽງສະຕຣິງ ຫຼື ອາເຣຂອງສະຕຣິງເທົ່ານັ້ນ, ພ້ອມທັງກວດສອບຄວາມຖືກຕ້ອງຂອງຊ່ອງຕົວແປ [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### importScan

ນຳເຂົ້າຈາກ `@webc.site/compile/deps.js`, `importScan(code, file_path = 'input.js')` ວິເຄາະ `import` ແບບສະຖານທີ່ ແລະ `import()` ແບບໄດນາມິກທີ່ເປັນລິດເຣລ:

- ສົ່ງຄືນ `{ rel_li, pkg_li }`, ລຶກຂໍ້ມູນຊ້ຳ ແລະ ຕັກຕາໂປຣໂຕຄອນໃນຕົວ `node:` ກັບ `bun:` ດ້ວຍອັດຕະໂນມັດ, ໃຊ້ສຳລັບການແກ້ໄຂຊື້ມການຂຶ້ນກັບຂອງສ່ວນປະກອບ ແລະ ການເກັບກຳຊື່ພາກສ່ວນໃນ `webc add`

### ລະຫັດຂໍ້ຜິດພາດ ແລະ ຄ່າຄົງທີ່

ນຳເຂົ້າຈາກ `@webc.site/compile/const.js`:

- ລະຫັດຂໍ້ຜິດພາດແບບຕົວເລກ: `ERR_NT_NESTED`（1）、`ERR_NT_KEY`（2）、`ERR_NT_VAR`（3）、`ERR_MACRO_ARG`（4）、`ERR_KEY_MISSING`（5）、`ERR_NT_MULTI`（6）、`ERR_NT_EMPTY`（7）
- ຄ່າຄົງທີ່ຂອງໂໝດ ແລະ ເປົ້າໝາຍ: `MODE_DEV`、`MODE_PROD`、`TARGET_WEB`、`TARGET_LYNX`、`IDENT_RE`
