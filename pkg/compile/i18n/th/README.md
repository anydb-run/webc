# @webc.site/compile

ใช้ OXC วิเคราะห์ JS ใช้ eslint-scope ระบุการผูกมัดที่นำเข้า และใช้ MagicString แก้ไขซอร์สโค้ดพร้อมสร้างซอร์สแมป

ทำหน้าที่คอมไพล์หลักสามประการ: เขียนใหม่การเรียก `$i18n` ภายในคอมโพเนนต์, ตรวจสอบและแพ็กคำแปล `.nt` เป็นแพ็กเกจภาษาแบบกะทัดรัด, สแกนการขึ้นทะเบียนโมดูลสัมพันธ์และแพ็กเกจบุคคลที่สามในซอร์สโค้ด

## การใช้

ตัวอย่างจาก [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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
  ['zh', 'สวัสดี,'],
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

## อินเทอร์เฟซ

### i18nFile

นำเข้าจาก `@webc.site/compile` คอมไพเลอร์จะระบุ `$i18n` ที่นำเข้าแบบสัมพัทธ์จาก `$i18n/_.js` และรองรับนามแฝงการนำเข้า พารามิเตอร์หรือตัวแปรเฉพาะที่มีชื่อเดียวกันในฟังก์ชันชั้นในจะคงเดิม มาโครเรียกได้โดยตรงเท่านั้นและรับฟังก์ชันลูกศรหนึ่งตัว การกำหนดมาโครให้ตัวแปรอื่น การส่งอาร์กิวเมนต์จริงหลายตัว หรือการใช้ดีคอนสตรักชันพารามิเตอร์จะกระตุ้น `ERR_MACRO_ARG` ชื่อพารามิเตอร์จะต้องปรากฏอยู่ในพจนานุกรมต้นทาง

- ใน `i18nFile(code, file_path, root, from_lang, options)` ตัวแปร `code` คือซอร์สโค้ดของโมดูล `file_path` คือพาธสัมบูรณ์ของโมดูล `root` คือไดเรกทอรีรากของคอมโพเนนต์ และ `from_lang` คือภาษาต้นทาง `options` ประกอบด้วย `mode`, `manifest` และ `demo_manifest` โดย `mode` อาจเป็น `dev`, `prod` หรือ `comp` สองรายการหลังคือ manifest ที่สร้างโดย `compileNt` หากไม่มีการนำเข้ามาโครจะคืนค่า `undefined` ฝั่งผู้เรียกใช้จะคงข้อความต้นฉบับไว้ เมื่อพบมาโครจะคืนค่า `{ code, map }` ในโหมดคอมโพเนนต์อิสระ `comp` จะไม่สร้าง source map ทำให้ `map` เป็น `null`
- คอมไพเลอร์จะค้นหาพจนานุกรมต้นทางจากโมดูลปัจจุบันขึ้นไปจนถึง `demo/` หรือไดเรกทอรีรากของโปรเจกต์ ไฟล์จุดเข้าของคอมโพเนนต์และโมดูลเสริมในไดเรกทอรีย่อยจะปฏิบัติตามกฎเดียวกัน
- โหมดพัฒนา `dev` จะใช้พจนานุกรมต้นทางตรวจสอบชื่อคีย์โดยตรง แยกโครงสร้างตามชื่อคีย์ และนำเข้า `i18nDev` จาก `$i18n/dev.js` โดยอัตโนมัติ การอัปเดตแบบร้อนสามารถปรับลำดับของรายการได้ `devLangCode` จะคอมไพล์เฉพาะคอมโพเนนต์และภาษาที่ร้องขอเท่านั้น
- การเรียกกลับในโหมดผลิตจะแยกโครงสร้างตามดัชนีตัวเลขของพจนานุกรมต้นทาง หาก `copy` มีดัชนี 0 และ `failed` มีดัชนี 2 การเรียกกลับ `(failed, copy) => …` จะถูกคอมไพล์เป็น `({2:failed,0:copy}) => …`
- โหมดผลิต `prod` สร้าง `i18nReg` จาก `manifest` และสร้าง `i18nDemo` สำหรับเดโมออนไลน์จาก `demo_manifest` ส่วนโหมดคอมโพเนนต์อิสระ `comp` ใช้ `i18nComp(import.meta.url, …)` ระบุตำแหน่งแพ็กเกจภาษาของตัวคอมโพเนนต์เอง

ฟังก์ชันช่วยในการคอมไพล์ภาษาที่นำเข้าจาก `@webc.site/compile/intl/compile.js`:

- `devLangCode(comp_dir, from_lang, lang)`: อ่านพจนานุกรมต้นฉบับของคอมโพเนนต์และรายการภาษาที่ระบุ ส่งคืนโค้ดโมดูลแพ็กเกจภาษาสำหรับโหมดพัฒนา หากภาษาเป้าหมายขาดหายจะใช้ภาษาต้นฉบับเป็นค่าสำรอง
- `compRead(dir, from_lang)`: อ่านข้อมูลภาษาทั้งหมดของคอมโพเนนต์ ส่งคืน `{ keys, lang_li, fb_li, lang_map }` หากไม่มีพจนานุกรมต้นฉบับจะส่งคืน `undefined` โดย `keys` คือการแมปจากชื่อคีย์ไปยังดัชนีตัวเลข และ `lang_map` คือการแมปจากภาษาไปยังอ็อบเจกต์พจนานุกรม

### การเผยแพร่คอมโพเนนต์อิสระ

`webc dl` อ่านพจนานุกรมของแต่ละคอมโพเนนต์โดยตรง และนำ `compAssets` กลับมาใช้ใหม่เพื่อสร้างแพ็กเกจภาษา โดยหลีกเลี่ยงการสแกนแบบเรียกซ้ำและการผสมรายการจากไดเรกทอรีย่อย

นำเข้า `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])` จาก `@webc.site/compile/pub.js` โดย `code` คือโค้ดต้นฉบับของโมดูลที่จะเผยแพร่ `comp` คือชื่อคอมโพเนนต์ หากไม่ได้ระบุจะถือเป็นการประมวลผลแบบบล็อกที่ใช้ร่วมกัน `min_css` คือข้อความสไตล์ที่ฝังในคำสั่งเรียก `cssLoad` และ `svg_hash_li` คือรายการแฮช SVG ร่วมที่ต้องนำเข้าในส่วนหัวของโมดูล ฟังก์ชันส่งคืนสตริงโค้ดต้นฉบับที่ปรับแก้แล้ว ซึ่งเปลี่ยนเส้นทางสัมพัทธ์ของเวอร์ชันดาวน์โหลดเป็นเส้นทาง CDN ฝัง CSS และ SVG ร่วม และชี้การเรียก `i18nComp` ที่นำเข้าไปยัง `./i18n/<comp>/`

การกำหนดค่าเริ่มต้นระดับคอมโพเนนต์ทั้งหมดถูกจัดเก็บใน `default.js` ในโฟลเดอร์เดียวกัน `webc dl` จะเก็บแหล่งโค้ดที่แก้ไขได้ไว้และรวบรวม dependencies ของมัน ส่วน `webc pub` จะ publish entry point เป็น `ชื่อกอมโพเนนต์.default.js` พร้อม rewrite การ import แบบ relative ของ `./_.js` และคอมโพเนนต์อื่น ๆ。

### เครื่องมือไฟล์และประเภทข้อมูล

นำเข้าจาก `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: แปลงให้เป็นเส้นทางแบบ POSIX ใช้สแลชหน้า (`/`) อย่างสม่ำเสมอ หากเป็นสตริงว่างจะส่งคืน `'.'`
- `realDir(path_str)`: คืนเส้นทางไดเรกทอรีจริงหลังจากวิเคราะห์ symbolic link แบบมาตรฐาน หากเส้นทางไม่มีอยู่จะส่งคืนเส้นทางสัมบูรณ์ที่ได้จากการวิเคราะห์
- `isDir(path_str)`: ตรวจสอบว่าเส้นทางมีอยู่จริงและเป็นไดเรกทอรีหรือไม่
- `isPathIn(parent, child)`: ตรวจสอบว่า `child` อยู่ภายใน `parent` หรือเหมือนกับ `parent` หรือไม่
- `dirClean(dir)`: ลบไดเรกทอรีแบบเรียกซ้ำแล้วสร้างไดเรกทอรีว่างขึ้นมาใหม่
- `fileCopy(src, dst)`: สร้างไดเรกทอรีหลักของเป้าหมายแล้วคัดลอกไฟล์
- `sha(input, len = 12, enc = 'base64url')`: คำนวณค่า digest SHA-256 แบบตัดทอน
- `csvSplit(li = [])`: แยกรายการพารามิเตอร์ที่คั่นด้วยจุลภาค พร้อมลบรายการซ้ำและรายการว่าง
- `pkgVerRead(dir, fallback = '0.1.0')`：อ่านหมายเลขเวอร์ชันจาก `package.json` ในไดเรกทอรีเป้าหมาย

นำเข้า `attrEsc(val)`、`htmlEsc(val)` และ `xmlEsc(val)` จาก `@webc.site/compile/escape.js` ซึ่งใช้สำหรับการ escape ค่าแอตทริบิวต์ ข้อความ HTML และข้อความ XML ตามลำดับ ทั้งสามฟังก์ชันจะ escape ตัวอักษร `&`、`<`、`>` และ `"` ส่วนสองฟังก์ชันหลังจะ escape apostrophe `'` เป็น `&#39;` และ `&apos;` ตามลำดับ

นำเข้าฟังก์ชันตรวจสอบประเภท `isStr(val)`、`isArr(val)`、`isBuf(val)`、`isU8(val)` และ `isObj(val)` จาก `@webc.site/compile/type.js` ฟังก์ชันเหล่านี้จะตรวจสอบประเภทข้อมูลพื้นฐานโดยอิงจาก constructor และไม่ใช้ `typeof` หรือการตรวจสอบข้าม realm

### เครื่องมือสแกนและ AST

นำเข้าจาก `@webc.site/compile/scan.js`:

- `dirSubList(dir)`：คืนค่ารายการชื่อไดเรกทอรีย่อยในไดเรกทอรีเป้าหมายที่เรียงตามชื่อและไม่รวมรายการที่ขึ้นต้นด้วยจุด
- `walkFiles(dir, skip_name = '')`：คืนค่าเส้นทางไฟล์ทั้งหมดในไดเรกทอรีเป้าหมายแบบเรียกซ้ำ โดยสามารถข้ามรายการระดับบนสุดที่มีชื่อระบุได้
- `compScan(ui_root)`: สแกนไดเรกทอรีคอมโพเนนต์ที่มีไฟล์ `_.js` หรือ `_.styl` และคืนค่าลิสต์ `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }`
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`: รวมรหัสภาษาจากคอมโพเนนต์และไดเรกทอรีเพิ่มเติม แล้วคืนค่าลิสต์ที่เรียงลำดับและไม่มีค่าซ้ำ สามารถส่งผลลัพธ์จาก `compScan` ที่มีอยู่เข้าไปใน `comp_li` เพื่อใช้ซ้ำได้

นำเข้าจาก `@webc.site/compile/ast.js`:

- `jsParse(code, file_path = 'input.js', range = false)`: ใช้ oxc แยกส่วน ESM แล้วคืนค่า AST ของโปรแกรม หากเกิดข้อผิดพลาดทางไวยากรณ์จะโยน `[ERR_MACRO_ARG, file_path, message]`
- `astVisit(program, handlers)`: ท่อง AST โดยใช้ `Visitor` ของ oxc โดย `handlers` ใช้ประเภทโหนดเป็นคีย์

### compileNt

นำเข้า `compileNt` และ `checkNt` จาก `@webc.site/compile/nt.js` โดยใส่ลิสต์ไดเรกทอรีเป็นพารามิเตอร์แรก การเรียกใช้แต่ละครั้งจะอ่านค่ากำหนดแยกต่างหาก จึงสามารถคอมไพล์แบบขนานได้

`await compileNt(dir_li, options)` สแกนคีย์ `i18n/<ภาษา>/_.nt` ในไดเรกทอรีที่ระบุ แล้วคอมไพล์เป็นแพ็กเกจภาษาผ่าน [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) และ [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- สามารถละเว้น `options` ได้ `cwd` ใช้ไดเรกทอรีงานปัจจุบันเป็นค่าเริ่มต้น `from_lang` เป็น `zh` `mode` เป็น `prod` และ `suffix` เป็น `.js`
- โดยค่าเริ่มต้นจะข้ามส่วนเดโม หากต้องการรวมเดโมให้ใช้ `include_demo: true` หรือหากต้องการคอมไพล์เฉพาะเดโมให้ใช้ `demo_only: true` เมื่อคอมไพล์เฉพาะเดโมจะอนุญาตให้ไม่มีพจนานุกรมเดโมได้ โดยคืนค่าลิสต์รายการว่างและลิสต์ทรัพยากรว่าง ส่วนโหมดอื่นหากไม่พบพจนานุกรมต้นทางจะเกิดข้อผิดพลาด
- ออกรูปแบบ ESM module พร้อม HTML escaping ตามความจำเป็น แต่ละรายการใน `manifest` มี `id` (รหัสคอมโพเนนต์) `keys` (การ map จากชื่อ key ไปยัง index) และ `lang_li` (รายการภาษา) ดิกชันนารีจะเก็บ key ของภาษาต้นทางทั้งหมด จัดเรียงตามลำดับไฟล์ต้นทาง。
- โหมด `dev` ออกรูปแบบ object ของชื่อ key ตามแต่ละคอมโพเนนต์ รองรับ hot update โดยสามารถแทรกและจัดเรียงคำศัพท์ใหม่ได้ โหมด `comp` ออกรูปแบบ array ที่อ่านตาม index สำหรับคอมโพเนนต์อิสระและเดโมออนไลน์ ทั้งสองมี path ไฟล์เป็น `<comp_key>/<lang>.js`。
- โหมด `prod` รวม array ของคอมโพเนนต์หลักตามแต่ละภาษา และใช้ 12 ตัวแรกจาก SHA-256 (base64url) เป็นชื่อไฟล์ คำศัพท์ที่ขาดหายจะถูกเติมด้วยภาษาต้นทางแบบ fallback และบันทึกใน `diag_li`
- คืนค่า `{ manifest, asset_li, diag_li }`

### checkNt

`await checkNt(dir_li, cwd, from_lang)` ตรวจสอบพจนานุกรมของคอมโพเนนต์และเดโม หากละเว้นไดเรกทอรีงานจะใช้ไดเรกทอรีปัจจุบัน หากละเว้นภาษาต้นทางจะตรวจสอบทุกภาษา แต่หากระบุภาษาจะตรวจสอบเฉพาะภาษานั้น

- บังคับให้แต่ละ directory ภาษาต้องมีไฟล์ `_.nt` ไม่เกินหนึ่งไฟล์, ชื่อ key ต้องเป็นไปตามหลัก identifier และค่าต้องเป็น string หรือ string array เท่านั้น, พร้อมตรวจสอบความถูกต้องของ variable slot ใน [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### การสแกนและตรวจสอบส่วนที่ต้องพึ่งพา

นำเข้าจาก `@webc.site/compile/dep_li.js`：

- `pkgNameOf(spec)`: ดึงชื่อแพ็กเกจจากสเปกของโมดูล โดยแพ็กเกจแบบ scoped จะคงรูป `@scope/name` ไว้
- `importScan(code, file_path = 'input.js')`：วิเคราะห์ `import` แบบคงที่และ `import()` แบบไดนามิกที่อยู่ในรูป literal โดยคืนค่า `{ rel_li, pkg_li }` พร้อมกำจัดรายการซ้ำและกรองโปรโตคอลในตัว `node:` และ `bun:` ออกโดยอัตโนมัติ
- `bareImportFind(out_dir, skip_name = '', allow_set = null)`: สแกนไฟล์ `.js` ในผลลัพธ์การสร้างแบบเรียกซ้ำ แล้วคืนค่า `[rel, pkg_li]` ของการนำเข้าแพ็กเกจ npm แบบ bare ครั้งแรกที่ยังพบ หากกำจัดหมดแล้วจะคืนค่า `null` พารามิเตอร์ `skip_name` จะข้ามรายการระดับบนสุดที่มีชื่อระบุ ส่วนชื่อแพ็กเกจใน `allow_set` จะไม่ถูกนับเป็นรายการที่ยังคงเหลือ
- `bareImportAssert(out_dir, err_code, skip_name = '', allow_set = null)`: เรียกใช้ `bareImportFind` และหากพบรายการที่ยังคงเหลืออยู่จะโยน `[err_code, message]`

### เครื่องมือทรัพยากร SVG

- `@webc.site/compile/svgDataUrl.js` ส่งออก `svgDataUrl(source)` เป็นค่าเริ่มต้น: บีบอัดช่องว่างและเครื่องหมายคำพูดใน SVG แบบง่าย แล้วคืนค่า URL `data:image/svg+xml,` ที่สามารถนำไปเขียนใน CSS ได้โดยตรง หากมีข้อความ, CDATA หรือเครื่องหมายคำพูดแบบผสมจะคงโครงสร้างดั้งเดิมไว้
- `@webc.site/compile/svgShare.js` ส่งออก `svgShare(css_map, share)` เป็นค่าเริ่มต้น: `css_map` คือการจับคู่จากคีย์ทรัพยากรไปยังข้อความ CSS ส่วน `share(hash, definition, owner_set)` รับแฮชของนิยาม SVG ที่ใช้ร่วมกัน, นิยามตัวแปร `--w_<hash>` และชุดคีย์ทรัพยากรที่เป็นเจ้าของ เมื่อทรัพยากรเดียวถูกใช้ซ้ำจะคงนิยามไว้ในชีตสไตล์ของตัวเอง แต่หากมีหลายทรัพยากรใช้นิยามร่วมกันจะส่งให้ฟังก์ชันคอลแบ็กจัดการ โดยฟังก์ชันจะแก้ไข `css_map` ในที่นั้น

### รหัสข้อผิดพลาดและค่าคงที่

นำเข้าจาก `@webc.site/compile/const.js`:

- รหัสข้อผิดพลาดแบบตัวเลข: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- ค่าคงที่โหมด: `MODE_DEV`、`MODE_COMP`、`MODE_PROD`
