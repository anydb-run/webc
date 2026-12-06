# @webc.site/rsbuild

ชุดปลั๊กอินและมิดเดิลแวร์เซิร์ฟเวอร์พัฒนาของ [Rsbuild](https://rsbuild.dev/) สำหรับรวมการสร้างฝั่งเว็บและ [Lynx](https://lynxjs.org/) ทั้งสองเข้าด้วยกัน。

รับผิดชอบการติดตั้งคอมไพล์ Stylus และการตรวจสอบข้อจำกัดสไตล์ข้ามคอมโพเนนต์ การเขียนทับมาโคร `$i18n` แบบเรียลไทม์ การให้บริการอินเทอร์เฟซขอแพ็กเกจภาษาในช่วงพัฒนาและการรีเฟรชแบบร้อนเมื่อไฟล์เปลี่ยนแปลง รวมถึงอินเทอร์เฟซดัชนีทรัพยากรของไซต์แสดงคอมโพเนนต์。

## การใช้งาน

ตัวอย่างสาธิตมาจาก [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// สร้างการตั้งค่า Web Rsbuild ที่มีมิดเดิลแวร์สำหรับพัฒนาไซต์แสดงตัวอย่าง
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // สร้างการตั้งค่า Lynx Rsbuild ที่มีช่องทางรีโหลดผ่าน SSE
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// ตรวจสอบกฎสไตล์ของคอมโพเนนต์ (ห้ามใช้ @import ข้ามคอมโพเนนต์ในไฟล์ _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## อินเทอร์เฟซ

### rsbuildConf

`await rsbuildConf(opts)` สร้างอ็อบเจกต์การตั้งค่า Rsbuild ที่สมบูรณ์:

- ตัวเลือกทั่วไป: `cwd`, `target` (`'web'` หรือ `'lynx'`), `entry`, `out_dir` (ค่าเริ่มต้นคือ `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- ตัวเลือกเฉพาะเว็บ: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- เมื่อเลือก `target: 'lynx'` จะโหลด [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) และเปลี่ยนเส้นทาง `@webc.site/web`, `clip.js` และ `scroll.js` ไปยังการ implement ที่สอดคล้องใน [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) พร้อมกำหนดกลยุทธ์การแยกแพ็กเกจแบบ `all-in-one`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` และพาธสตรีมเหตุการณ์ถาวร `I18N_WATCH_PATH` (`'/_i18n_watch'`) จะถูกส่งออกจากรูทเริ่มต้น:

- เรียกใช้ `stylCheck` ก่อนแปลงไฟล์ `.styl`
- เมื่อแปลงโมดูล `.js` ที่มี `$i18n` จะค้นหาขึ้นไปยังไฟล์ `i18n/<from_lang>/_.nt` ของคอมโพเนนต์ แล้วเรียกใช้ `i18nTransform`
- เซิร์ฟเวอร์พัฒนามีอินเทอร์เฟซคอมไพล์ตามความต้องการที่ `/_i18n/<comp_key>/<lang>.js` และการส่ง SSE เมื่อมีการเปลี่ยนแปลงไฟล์ `.nt`

### stylCheck และ stylCompile

นำเข้าจาก `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: ตรวจสอบไฟล์ทั้งหมดที่ลงท้ายด้วย `/_.styl` ว่ามีกฎ `@import` หรือไม่ หากพบการอ้างอิงข้ามคอมโพเนนต์ จะโยนข้อผิดพลาดแบบมีโครงสร้างและแจ้งให้นำเข้าในไฟล์ `_.js`
- `stylCompile(code, file_path, compress = false)`: เรียกใช้ `stylCheck` ก่อน จากนั้นใช้ [Stylus](https://stylus-lang.com/) คอมไพล์เป็นสตริง CSS บริสุทธิ์

### pluginLynxReload และ lanIpFind

นำเข้าจาก `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: ลงทะเบียนเอนด์พอยต์ SSE ที่ `RELOAD_PATH` (`'/_webc_reload'`) ทุกครั้งที่ Lynx คอมไพล์แบบเพิ่มส่วนและไม่มีข้อผิดพลาด จะส่ง `data: reload` ไปยังไคลเอนต์โฮสต์
- `lanIpFind()`: คืนค่าที่อยู่ IPv4 ในเครือข่ายท้องถิ่นที่ไม่ใช่ loopback แรกของเครื่อง เพื่อให้อุปกรณ์เคลื่อนที่สแกน QR หรือป้อนที่อยู่สำหรับดีบัก

### เครื่องมือและปลั๊กอินสำหรับไซต์แสดงตัวอย่าง

นำเข้าจาก `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: ในโหมดพัฒนาไซต์แสดงตัวอย่าง จะดักจับ `/ls/<lang>.json` และ `/doc/<Comp>/<lang>.md` เพื่อคืนค่ารายการคอมโพเนนต์และเอกสารแบบไดนามิก
- ส่งออกตัวช่วยเสริม: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
