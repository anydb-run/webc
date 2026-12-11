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
  "import { $txt } from '../dom/_.js'\n" +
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

// ตรวจสอบและสร้างแพ็กเกจภาษา Web ESM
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

### การอ่านเครื่องมือและเวอร์ชัน

นำเข้าจาก `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: แปลงให้เป็นเส้นทาง POSIX แบบ forward slash อย่างสม่ำเสมอ
- `realDir(path_str)`: คำนวณและ normalize เส้นทาง directory จริงหลัง resolve symlink
- `isDir(path_str)`: ตรวจสอบว่าเส้นทางมีอยู่และเป็น directory
- `sha(input, len = 12, enc = 'base64url')`：คำนวณค่าแฮช SHA-256 แบบตัดทอน
- `csvSplit(li)`：แยกพารามิเตอร์ที่คั่นด้วยจุลภาค พร้อมกำจัดรายการซ้ำและรายการว่าง
- `pkgVerRead(dir, fallback = '0.1.0')`：อ่านหมายเลขเวอร์ชันจาก `package.json` ในไดเรกทอรีเป้าหมาย

### compileNt

นำเข้าจาก `@webc.site/compile/nt.js`, สแกนคำแปล `i18n/<ภาษา>/_.nt` ใน directory ที่กำหนดและคอมไพล์เป็นแพ็กเกจภาษาผ่าน [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) และ [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- รับค่ากำหนด `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- ค่า export เริ่มต้นจะเป็นอาร์เรย์ ESM และโมดูลฟังก์ชันลูกศร พร้อมฟังก์ชันแปลงการหลบ HTML แบบต่ำที่สุดเมื่อจำเป็น โดยแต่ละรายการใน `manifest` จะบันทึก `lang_li` ไว้ด้วย
- ในโหมดพัฒนาหรือโหมด `demo_only` จะส่งออกแพ็กเกจส่วนประกอบ/เดโมแบบแยกอิสระตามรูปแบบ `<comp_key>/<lang>.js` ส่วนโหมดโปรดักชันจะรวบรวมส่วนประกอบหลักตามภาษา และใช้ 12 ตัวอักษรแรกของ SHA-256 ที่เข้ารหัส base64url เป็นชื่อไฟล์ หากขาดรายการข้อมูลจะใช้ภาษาต้นทางมาเติมแทนโดยอัตโนมัติและบันทึกลงใน `diag_li`
- คืนค่า `{ manifest, asset_li, diag_li }`

### checkNt

นำเข้าจาก `@webc.site/compile/nt.js`, ทำการตรวจสอบโครงสร้างและไวยากรณ์เบื้องต้นแบบ static:

- รับค่า config `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- บังคับให้แต่ละ directory ภาษาต้องมีไฟล์ `_.nt` ไม่เกินหนึ่งไฟล์, ชื่อ key ต้องเป็นไปตามหลัก identifier และค่าต้องเป็น string หรือ string array เท่านั้น, พร้อมตรวจสอบความถูกต้องของ variable slot ใน [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### การสแกนและตรวจสอบส่วนที่ต้องพึ่งพา

นำเข้าจาก `@webc.site/compile/deps.js`：

- `importScan(code, file_path = 'input.js')`：วิเคราะห์ `import` แบบคงที่และ `import()` แบบไดนามิกที่อยู่ในรูป literal โดยคืนค่า `{ rel_li, pkg_li }` พร้อมกำจัดรายการซ้ำและกรองโปรโตคอลในตัว `node:` และ `bun:` ออกโดยอัตโนมัติ
- `bareImportFind(out_dir, skip_name = '')`：สแกนไฟล์ `.js` ในผลลัพธ์การสร้างแบบเรียกซ้ำ และคืนค่า `[rel, pkg_li]` ของไฟล์ที่พบการนำเข้าแพ็กเกจ npm แบบ bare เป็นตัวแรก (หากกำจัดหมดแล้วจะคืนค่า `null`)

### รหัสข้อผิดพลาดและค่าคงที่

นำเข้าจาก `@webc.site/compile/const.js`:

- รหัสข้อผิดพลาดแบบตัวเลข: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- ค่าคงที่โหมด: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`
