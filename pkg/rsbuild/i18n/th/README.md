# @webc.site/rsbuild

ปลั๊กอินคอมไพล์ ตัวตรวจสอบสไตล์ และตัวสร้างโค้ดเริ่มต้นสำหรับ [Rsbuild](https://rsbuild.dev/) ที่รองรับ webc

รับผิดชอบการติดตั้งปลั๊กอินคอมไพล์ Stylus และการตรวจสอบข้อจำกัดด้านสไตล์ข้ามคอมโพเนนต์ การปรับแก้มาโคร `$i18n` ตามขอบเขตของคอมโพเนนต์/เดโม การจัดหาแพ็กเกจภาษาตามความต้องการในช่วงพัฒนาและอินเทอร์เฟซ SSE ฮอทรีเฟรช รวมถึงการสร้างแผนที่เส้นทางรันไทม์และโค้ดเริ่มต้น

## การใช้งาน

ตัวอย่างสาธิตมาจาก [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// สร้างการตั้งค่าที่มีปลั๊กอินคอมไพล์ WebC Stylus และ $i18n
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// ตรวจสอบกฎสไตล์ของคอมโพเนนต์ (ห้ามใช้ @import ข้ามคอมโพเนนต์ในไฟล์ _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## อินเทอร์เฟซ

### rsbuildConf

`rsbuildConf(opts)` สร้างอ็อบเจกต์การกำหนดค่า Rsbuild ที่สมบูรณ์:

- ตัวเลือกทั่วไป: `cwd`, `entry`, `out_dir` (ค่าเริ่มต้นคือ `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- ตัวเลือกด้านเอาต์พุตและหน้าเว็บ: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` พร้อมด้วยเส้นทางสตรีมเหตุการณ์ `I18N_WATCH_PATH` (`'/_i18n_watch'`) และฟังก์ชันช่วย `compDirFind`, `devLangLoad` ซึ่งส่งออกจากรูทเริ่มต้น:

- เรียกใช้ `stylCheck` ก่อนแปลงไฟล์ `.styl`
- เมื่อแปลงโมดูล `.js` ที่มี `$i18n` จะค้นหาขึ้นไปยังไฟล์ `i18n/<from_lang>/_.nt` ที่ใกล้ที่สุด (และตัดทันทีที่ถึงขอบเขตไดเรกทอรี `demo/` เพื่อป้องกันไม่ให้ไฟล์เดโมใช้ข้อความจากคอมโพเนนต์หลักโดยไม่ตั้งใจ)
- ในโหมดผลิต ข้อความของแพ็กเกจหลักจะถูกคอมไพล์ผ่าน `manifest` เป็น `i18nReg` ส่วนแพ็กเกจเดโมจะถูกคอมไพล์ผ่าน `demo_manifest` เป็น `i18nComp`; เซิร์ฟเวอร์พัฒนาจะมีอินเทอร์เฟซคอมไพล์ตามความต้องการที่ `/_i18n/<comp_key>/<lang>.js` และการส่ง SSE สำหรับเฝ้าติดตามไฟล์ `.nt` ในตัว

### boot และ runtimeMapBuild

นำเข้าจาก `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`：แยกวิเคราะห์เส้นทางจริงของ `@webc.site/i18n` และตัวฉีด CSS ในตัว แล้วคืนค่า `alias` ของ Rsbuild และ `dl_map` สำหรับการสร้าง `dl` แบบซิงโครนัส
- `i18nBootCode(opts)`: สร้างโค้ดเริ่มต้นสำหรับการเฝ้าติดตามในช่วงพัฒนาของ `langConf` และ `/_i18n_watch` ที่ใช้ร่วมกัน

### stylCheck และ stylCompile

นำเข้าจาก `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: ตรวจสอบไฟล์ทั้งหมดที่ลงท้ายด้วย `/_.styl` ว่ามีกฎ `@import` หรือไม่ หากพบการอ้างอิงข้ามคอมโพเนนต์ จะโยนข้อผิดพลาดแบบมีโครงสร้างและแจ้งให้นำเข้าในไฟล์ `_.js`
- `stylCompile(code, file_path, compress = false)`: เรียกใช้ `stylCheck` ก่อน จากนั้นใช้ [Stylus](https://stylus-lang.com/) คอมไพล์เป็นสตริง CSS บริสุทธิ์
