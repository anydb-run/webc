# เครื่องจักรสถานะแบบไม่ใช้เรกูลาร์สำหรับวิเคราะห์ Markdown

เครื่องมือวิเคราะห์ CommonMark / GFM / Frontmatter / Math Markdown และคอมไพเลอร์ HTML ที่สร้างด้วยเครื่องจักรสถานะ JS ล้วน โค้ดวิเคราะห์หลักไม่ใช้เรกูลาร์เอ็กซ์เพรสชันเลย มีฟิลเตอร์ความปลอดภัย HTML แบบ Isomorphic ในตัว และนำเข้า `ui/math` แบบไดนามิกตามความจำเป็นเพื่อเรนเดอร์สูตร

## วิธีใช้งาน

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` และ `toHtml(md_text, opt)` ใช้ตัวเลือกการเรนเดอร์ร่วมกัน ทุกครั้งที่เรียก `mdOptions()` จะสร้างอินสแตนซ์แยกต่างหาก.

- `setBreaks`, `setStripH1`, `setHeadingIds`, `setExtBlank` ควบคุมการขึ้นบรรทัดใหม่ การลบหัวข้อระดับ 1 การสร้าง ID สำหรับหัวข้อ และการเปิดลิงก์ภายนอกในหน้าต่างใหม่ ตามลำดับ.
- `setPrefix(href_prefix, src_prefix = '')` ตั้งค่าคำนำหน้าสำหรับลิงก์และแหล่งข้อมูลในครั้งเดียว หากคำนำหน้าแหล่งข้อมูลเป็นค่าว่างจะใช้คำนำหน้าลิงก์แทน.
- `setHrefResolve(resolve)` ตั้งค่าฟังก์ชันแก้ไขลิงก์แบบกำหนดเอง ซิกเนเจอร์เป็น `resolve(raw, is_img)` ซึ่ง `is_img` ใช้แยกแยะที่อยู่รูปภาพ หากคืนค่าสตริงที่ไม่ว่างจะใช้ค่านั้นก่อน หากคืนค่าว่างจะกลับไปใช้การต่อคำนำหน้า.
- `setMathRender(render)` ฉีดฟังก์ชันเรนเดอร์สูตร ซิกเนเจอร์เป็น `render(tex, display)` ซึ่ง `display` เป็นจริงเมื่อเรนเดอร์สูตรแบบบล็อก หากไม่ระบุจะคืนค่า MathML เริ่มต้น.
- `setMathFont(url)` ระบุสไตล์ชีตฟอนต์ที่จะโหลดเมื่อเรนเดอร์แบบอะซิงโครนัส หากเป็นสตริงว่างจะปิดการโหลด.
- `parse(md_text = '')` คืนค่า AST แบบบล็อก, `meta` และ `has_math` ส่วน `mdBrief(md_text = '')` คืนค่า `[title, body, meta]` และ `render(md_text = '', opt?)` กับ `toHtml(md_text = '', opt?)` คืนค่า `{ html, title, desc, toc_li, meta, has_math }`.

## คุณสมบัติ

- เครื่องจักรสถานะที่ใช้ตัวอักษรล้วนโดยไม่มีเรกูลาร์เอ็กซ์เพรสชัน รองรับทั้งเบราว์เซอร์ Node และ Bun
- รองรับ Frontmatter (ระบุเฉพาะ `tag`、`date`、`author`、`publish` ได้เท่านั้น และสามารถเว้นว่างได้ทุกตัว; `tag` ใช้ `#a #b` หรือเขียนแบบรายการ; หน้าที่ตั้งค่า `publish: false` จะแสดงเป็นฉบับร่างในโหมดการพัฒนาและถูกข้ามในการ build เพื่อเผยแพร่; ส่วนหัวเรื่องจะรับเฉพาะ H1 ตัวแรก) รวมถึงตาราง GFM, checkbox งาน, บล็อก Quote Alert ของ GitHub, และ TOC พร้อม anchor หัวเรื่อง
- มีฟิลเตอร์ XSS ด้วยเครื่องจักรสถานะแบบ Isomorphic ในตัว (บล็อก `javascript:` `vbscript:` `data:` ที่ไม่ใช่รูปภาพ และแท็ก/เหตุการณ์ที่เป็นอันตราย)
- แยกแยะระหว่างราคา `$100` กับสูตรในบรรทัด `$E=mc^2$` / `$$...$$` โดยอัตโนมัติ และนำเข้า `../math/_.js` แบบไดนามิกตามความจำเป็น
