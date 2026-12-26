# math แปลง LaTeX แบบเบาไปเป็น MathML ดั้งเดิมพร้อมโหลดฟอนต์ตามต้องการ

ใช้ JS ล้วนคอมไพล์สูตร LaTeX ให้เป็น MathML แบบเนทีฟ แชร์ตรรกะการสแกนอักขระ การจับคู่วงเล็บ และการ escape ตัวเดียวกับ [Markdown](../../../markdown/i18n/zh/README.md) ผ่าน [scan](../../../scan/i18n/zh/README.md) โดยไม่พึ่งไลบรารีแยก

## จุดเชื่อมต่อหลัก

การเรียกขั้นต่ำ `mathml(tex)` คืนสตริง HTML ของสูตรในบรรทัด หากต้องการให้อยู่บรรทัดเดียวให้ส่ง `true` เป็นพารามิเตอร์ที่สอง ฝั่งเบราว์เซอร์ใช้ `mathFontEnsure(url)` โหลดฟอนต์ ส่วนหน้าเพจสแตติกใช้ `mathHeadHtml(url)` สร้างเนื้อหาส่วนหัว

## วิธีใช้งาน

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// SSG (การสร้างเว็บไซต์แบบสแตติก) แทรกแท็กส่วนหัวเฉพาะหน้าที่มีสูตร ตามการตั้งค่า site.nt math.font
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## คุณสมบัติ

- แยกส่วนและแสดงผลนิพจน์ระดับบนสุดทีละส่วน โดยคงรหัสต้นฉบับสูตรไว้ใน `<annotation encoding="application/x-tex">`
- รองรับตัวยกตัวห้อย เศษส่วน รากที่ n เมทริกซ์ `cases` `align` อักษรกรีก และตัวดำเนินการแคลคูลัส
- เมื่อนำเข้าโมดูล จะโหลด `18s@0.2.26/m.css` แบบไดนามิกโดยอัตโนมัติ เว็บไซต์เขียนทับการตั้งค่าผ่าน `math.font` ใน `site.nt` ได้ หน้าที่ไม่มีสูตรไม่ใช้ฟอนต์และสคริปต์เพิ่มเติม

## พารามิเตอร์และการส่งออก

- ส่งออกค่าเริ่มต้น `mathml(tex, block = false)`：`tex` คือรหัสต้นฉบับ LaTeX เมื่อ `block` เป็นจริง จะเพิ่ม `display="block"` และคืนสตริง MathML แบบเนทีฟ
- `mathFontEnsure(css_url = '', doc = globalThis.document)`：แทรกสไตล์ชีตฟอนต์และกฎการพิมพ์ตัวอักษรพื้นฐานลงในเอกสาร หากไม่มี `doc` คืนค่า `false` การแทรกครั้งแรกคืนค่า `true` หากมีอยู่แล้วหรือมีสไตล์ชีตเนื้อหาเดียวกันคืนค่า `false` การส่ง `css_url` ที่แตกต่างจะอัปเดตที่อยู่ลิงก์ที่มีอยู่
- `mathHeadHtml(css_url = MATH_CSS_URL)`：สร้างสตริง `<link data-webc-math>` และ `<style data-webc-math>` แบบอินไลน์สำหรับใช้ในส่วนหัวของหน้าเพจสแตติก
- ส่งออกค่าคงที่ `MATH_CSS`, `MATH_CSS_URL` และ `MATH_FONT_FAMILY` ซึ่งให้กฎการพิมพ์ตัวอักษรพื้นฐาน ที่อยู่ฟอนต์เริ่มต้น และชื่อตระกูลฟอนต์ `m` ตามลำดับ
