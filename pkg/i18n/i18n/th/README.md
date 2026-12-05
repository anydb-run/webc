# @webc.site/i18n

ระบบจัดการสถานะรันไทม์อรรถประโยชน์ภาษาหลายภาษาแบบเบาweight และตัวโหลดตามความต้องการ ครอบคลุมทั้ง Web และ [Lynx](https://lynxjs.org/)

แชร์บัสสถานะเรียลไทม์ผ่าน `globalThis[Symbol.for('webc:i18n')]` เพื่อให้คอมโพเนนต์ที่นำเข้าออนไลน์หลายตัวหรืออินสแตนซ์โหลดแบบผสมซิงค์การสลับภาษาในแท็บปัจจุบันแบบเรียลไทม์ และซิงค์ไปยังแท็บอื่น ๆ เดียวกันต้นทางผ่าน `BroadcastChannel` ได้

## การใช้งาน

ตัวอย่างจาก [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

```js
import {
  LANG,
  i18nReg,
  i18nReset,
  langConf,
  langSet,
  onLang
} from '@webc.site/i18n'

const PACKS = {
    zh: [['ยินดีต้อนรับ', ['สวัสดี，', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// กำหนดภาษาที่รองรับ ภาษาเริ่มต้น และตัวโหลดแพ็กเกจภาษาแบบอสังค์รรม
langConf({
  lang_li: ['zh', 'en'],
  lang: 'zh',
  prod_load: async (code) => PACKS[code]
})

const unWatch = onLang((code) => console.log('lang:', code)),
  unComp = i18nReg(0, ([title, greet]) => {
    console.log(LANG, '->', title, '|', greet('WebC'))
  })

await tick()
// หลังสลับภาษาแล้วจะดึงแพ็กเกจภาษาเป้าหมายและรัน callback ของคอมโพเนนต์ที่ใช้งานอยู่ใหม่โดยอัตโนมัติ
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## อินเทอร์เฟซ

### ตัวแปรสถานะ

- `LANG`: ส่งออกโค้ดภาษาที่ใช้งานอยู่ปัจจุบัน (อ่านอย่างเดียว)
- `LANG_LI`: ส่งออกรายชื่อภาษาที่ใช้ได้ทั้งหมดในค่ากำหนด (อ่านอย่างเดียว)

### langConf

`langConf(opts)` เริ่มต้นหรืออัปเดตค่ากำหนดรันไทม์ รับอ็อบเจกต์ค่ากำหนดแบบมีชื่อ:

- `lang_li`: อาร์เรย์ของโค้ดภาษาที่ใช้ได้
- `lang`: ภาษาเริ่มต้นที่บังคับระบุ หากเว้นว่างจะอ่านจาก `localStorage.L`, `lang_li[0]` ตามลำดับ หรือฟอลแบ็กเป็น `'zh'`
- `from_lang`: โค้ดภาษาต้นทางแบบฟอลแบ็ก
- `lang_map`: อ็อบเจกต์แมปจากโค้ดภาษาไปยังที่อยู่อีกของแพ็กเกจภาษาเวอร์ชัน production
- `base`: คำนำหน้าเส้นทางสัมพัทธ์ของแพ็กเกจ production ค่าเริ่มต้น `'/'`
- `dev_base`: คำนำหน้าเส้นทางดึงแบบคอมโพเนนต์ในโหมดพัฒนา ค่าเริ่มต้น `'/_i18n/'`
- `prod_load` / `dev_load`: ตัวโหลดอสังค์รรมแบบกำหนดเอง เหมาะกับการ bridge ข้ามเธรดหรือการทดสอบหน่วยความจำ

### langSet

`langSet(code)` สลับภาษาปัจจุบัน อัปเดต local storage และซิงค์ไปยังแท็บอื่น ๆ เดียวกันต้นทางผ่าน `BroadcastChannel('webc:lang')` จากนั้นแจ้งเตือนผู้รับข่าวสารทั้งหมด

### onLang

`onLang(fn)` ลงทะเบียน callback การเปลี่ยนแปลงภาษาแบบ global หาก `LANG` เริ่มต้นแล้วจะรันทันทีหนึ่งครั้ง และคืนค่าฟังก์ชันยกเลิกการผูก

### $i18n

ฟังก์ชันเครื่องหมายจัดที่ว่างในขั้นตอนการ compile หากไม่ได้รับการแปลงโดย [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) แล้วเรียกใช้โดยตรงในขั้นตอนรันไทม์จะ throw exception

### อินเทอร์เฟซรันไทม์ของผลลัพธ์การ compile

ฟังก์ชันด้านล่างถูกสร้างและเรียกใช้โดยอัตโนมัติจากปลั๊กอิน compile หรือตัวแพ็คคอมโพเนนต์แบบ standalone:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`: การ bind แบบ self-contained โหลดตามความต้องการสำหรับคอมโพเนนต์ export แบบ standalone และออนไลน์ URL หากไม่ได้เรียก `langConf` อย่างชัดเจนจะ match ภาษาเริ่มต้นจาก `localStorage.L`, `navigator.language` และ `from_lang` ตามลำดับ โหลดและแคชภาษาแพ็กเกจตาม `new URL(base_rel + lang + '.js', meta_url)`
- `i18nReg(comp_id, apply)`: บอนด์คอมโพเนนต์ ID ในโหมดแพ็กเกจสมบูรณ์ production ดึงแพ็กเกจสมบูรณ์แล้วเรียก `apply` ด้วย `bundle_li[comp_id]` พร้อมลำดับ request ป้องกันการ overwrite สลับที่จาก concurrency
- `i18nDev(comp_key, apply)`: โหมดพัฒนาดึงคำศัพท์ของคอมโพเนนต์เดียวตาม `comp_key` และลงทะเบียน hook รีเฟรช version number
- `i18nDevDrop(comp_key)`: ในโหมดพัฒนา increment version number ของคอมโพเนนต์ ล้างแคชของคอมโพเนนต์นั้นและดึงคำศัพท์ปัจจุบันใหม่ทันที
- `devUrl(comp_key, code)`: คำนวณ URL คำขอแพ็กเกจพัฒนาที่พารามิเตอร์ทำลายแคช `?v=`
- `i18nApply(code, bundle_li)`: เมื่อเธรดหลักของ Lynx รับข้อมูลจาก background แล้ว inject เข้า cache production และใช้ภาษา
- `i18nReset()`: รีเซ็ต cache รันไทม์ ปิด `BroadcastChannel` และล้างสถานะ subscription และค่ากำหนด สำหรับใช้แยกชั้นในการทดสอบ unit

### tplBind

นำเข้าจาก `@webc.site/i18n/tpl.js`:

- `tplBind(entry_li)`: บอนด์อาร์เรย์ชิ้นส่วนแบบ compact ของ Lynx (ตัวเลขเต็มปกติแสดงดัชนีการแทนค่าพารามิเตอร์แบบ raw, อาร์เรย์สมาชิกเดียว `[idx]` แสดงการแทนค่าแบบ HTML escape) เป็นสตริงที่เรียกได้หรือฟังก์ชัน closure
