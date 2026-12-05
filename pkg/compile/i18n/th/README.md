# @webc.site/compile

ไลบรารีเครื่องมือช่วงคอมไพล์สำหรับส่วนหน้า (frontend) ที่สร้างบน [oxc-parser](https://www.npmjs.com/package/oxc-parser) และ [magic-string](https://www.npmjs.com/package/magic-string)

ทำหน้าที่คอมไพล์หลักสามประการ: เขียนใหม่การเรียก `$i18n` ภายในคอมโพเนนต์, ตรวจสอบและแพ็กคำแปล `.nt` เป็นแพ็กเกจภาษาแบบกะทัดรัด, สแกนการขึ้นทะเบียนโมดูลสัมพันธ์และแพ็กเกจบุคคลที่สามในซอร์สโค้ด

## การใช้

ตัวอย่างจาก [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

// แปลงฟังก์ชัน callback ของ $i18n เป็นการเข้าถึงดัชนีอาร์เรย์โหมด production และสร้าง source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// ดึงเส้นทางโมดูลสัมพันธ์และชื่อแพ็กเกจ npm ของบุคคลที่สามจากซอร์สโค้ด
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// ตรวจสอบและสร้างแพ็กเกจภาษา Web ESM และ Lynx JSON เป็นแยกต่างหาก
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: สวัสดี，$[name]\n'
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

## อินเทอร์เฟซ

### i18nTransform

ส่งออกจากเอ็นทรี่เริ่มต้นของ `@webc.site/compile` ด้วยลายเซ็น `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- แทนที่การนำเข้าและเรียกใช้ `$i18n` จาก `@webc.site/i18n` ด้วย `i18nReg` (โหมด production) หรือ `i18nDev` (โหมด development)
- ตรวจสอบว่า callback ต้องเป็น arrow function และพารามิเตอร์ทั้งหมดต้องเป็น identifier บริสุทธิ์, เขียนใหม่การอ้างอิงพารามิเตอร์ที่ไม่ถูก shadow ใน scope chain อย่างปลอดภัย (รองรับการขยาย property สั้นแบบ object เช่น `{ hello }` -> `{ hello: _l[0] }`)
- คืนค่า `{ code, map, changed }`; หากไม่เกี่ยวข้องกับ `$i18n` จะคืนค่าเหมือนเดิมพร้อม `changed: false`

### การแปลงเพื่อแพ็กคอมโพเนนต์แบบเดี่ยว

ส่งออกจากเอ็นทรี่เริ่มต้นของ `@webc.site/compile` เช่นเดียวกัน:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: เขียนใหม่ `$i18n(...)` เป็น runtime call แบบ standalone ESM `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: เขียนใหม่ `cssLoad` และ relative import `../` จากผลลัพธ์ขั้นตอนแรกให้เป็นโครงสร้าง root directory สำหรับ publish, เติม CSS แบบ minify และการอ้างอิง `./svg/<hash>.js` ที่กำจัดความซ้ำ พร้อม redirect `./i18n/<comp>/`

### เครื่องมือเส้นทางไฟล์

นำเข้าจาก `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: แปลงให้เป็นเส้นทาง POSIX แบบ forward slash อย่างสม่ำเสมอ
- `realDir(path_str)`: คำนวณและ normalize เส้นทาง directory จริงหลัง resolve symlink
- `isDir(path_str)`: ตรวจสอบว่าเส้นทางมีอยู่และเป็น directory

### compileNt

นำเข้าจาก `@webc.site/compile/nt.js`, สแกนคำแปล `i18n/<ภาษา>/_.nt` ใน directory ที่กำหนดและคอมไพล์เป็นแพ็กเกจภาษาผ่าน [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) และ [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- รับค่า config `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }`
- รองรับ `target: 'web'` (ส่งออก default export เป็น ESM array และโมดูล arrow function, มี HTML escaping ขั้นต่ำแบบ built-in ตามความต้องการ) และ `target: 'lynx'` (ส่งออก compact JSON fragment array)
- โหมด development ส่งออกแพ็กเกจคอมโพเนนต์เดี่ยวแบบ `<comp_key>/<lang>.js`; โหมด production รวมคอมโพเนนต์ทั้งหมดโดยภาษาและใช้ 12 ตัวอักษรแรกของ SHA-256 base64url เป็นชื่อไฟล์, คำแปลที่หายไปจะถูกเติมด้วย fallback จากภาษาต้นทางโดยอัตโนมัติและบันทึกใน `diag_li`
- คืนค่า `{ manifest, asset_li, diag_li }`

### checkNt

นำเข้าจาก `@webc.site/compile/nt.js`, ทำการตรวจสอบโครงสร้างและไวยากรณ์เบื้องต้นแบบ static:

- รับค่า config `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- บังคับให้แต่ละ directory ภาษาต้องมีไฟล์ `_.nt` ไม่เกินหนึ่งไฟล์, ชื่อ key ต้องเป็นไปตามหลัก identifier และค่าต้องเป็น string หรือ string array เท่านั้น, พร้อมตรวจสอบความถูกต้องของ variable slot ใน [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### importScan

นำเข้าจาก `@webc.site/compile/deps.js`, `importScan(code, file_path = 'input.js')` วิเคราะห์ static `import` และ literal dynamic `import()`:

- คืนค่า `{ rel_li, pkg_li }`, กำจัดความซ้ำโดยอัตโนมัติและกรองโปรโตคอล built-in `node:` และ `bun:`, ใช้สำหรับ `webc add` ในการ resolve ความขึ้นทะเบียนของคอมโพเนนต์แบบ recursive และรวบรวมชื่อแพ็กเกจ

### รหัสข้อผิดพลาดและค่าคงที่

นำเข้าจาก `@webc.site/compile/const.js`:

- รหัสข้อผิดพลาดแบบตัวเลข: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- ค่าคงที่โหมดและเป้าหมาย: `MODE_DEV`, `MODE_PROD`, `TARGET_WEB`, `TARGET_LYNX`, `IDENT_RE`
