# math แปลง LaTeX แบบเบาไปเป็น MathML ดั้งเดิมพร้อมโหลดฟอนต์ตามต้องการ

คอมไพเลอร์วิเคราะห์และแปลงสูตรคณิตศาสตร์ LaTeX เป็น MathML ดั้งเดิม โดยเขียนด้วย JS ล้วนไร้การพึ่งพาไลบรารีภายนอก มาพร้อมฟอนต์ Latin Modern Math WOFF2 ที่โฮสต์ด้วยตัวเองและเครื่องมืออัดฉีดตามต้องการ

## วิธีใช้งาน

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// อัดฉีด @font-face และสไตล์การจัดหน้าตามต้องการฝั่งไคลเอนต์
mathFontEnsure()

// การสร้างเว็บไซต์แบบสถิต (SSG) อัดฉีดแท็กส่วนหัวเฉพาะหน้าที่มีสูตรเท่านั้น
const head_tags = mathHeadHtml('/font/math.woff2')
```

## คุณสมบัติ

- คอมไพล์จากเลกเซอร์และ AST ออกเป็น `<math>`, `semantics` และ `<annotation encoding="application/x-tex">` ดั้งเดิม
- รองรับตัวยกตัวห้อย เศษส่วน รากที่ n เมทริกซ์ `cases` `align` อักษรกรีก และตัวดำเนินการแคลคูลัส
- โฮสต์ฟอนต์ด้วยตัวเองที่ `font/math.woff2` (Latin Modern Math) โหลดแบบไดนามิกตามต้องการร่วมกับ `ui/markdown` ทำให้หน้าที่ไม่มีสูตรไม่มีค่าใช้จ่ายด้านฟอนต์และสคริปต์เลย
