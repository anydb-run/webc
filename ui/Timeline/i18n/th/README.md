# การนำทางไทม์ไลน์แบบการ์ดวันที่ตามกลุ่มปี

การนำทางไทม์ไลน์ตามปีที่ดูดติดหน้าจอสำหรับรายการบทความบล็อกและบันทึกเวอร์ชัน บนเดสก์ท็อปจะแสดงผลเป็นการ์ดแบบเหลวแก้วที่ไม่มีเงาภายนอกพร้อมกรอบเลือกแบบ `3px double` ส่วนบนมือถือ（`<= 860px`）จะยุบตัวเป็นแถบเลื่อนแนบแน่นแนวนอนโดยอัตโนมัติ พร้อมลิ้นชักเก็บถาวรเต็มรูปแบบ `Side` รองรับการเรนเดอร์แบบ CSR และการไฮเดรต DOM สถิตด้วย SSG

## ตัวอย่างการใช้งาน

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'บล็อก',
  [['2026', [['การเปิดตัวเอนจิน', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// ไฮเดรต DOM สถิตแบบค่อยเป็นค่อยไป
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## พารามิเตอร์และการส่งออก

- ส่งออกโดยค่าเริ่มต้น `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: คืนค่า `{ setGroups, setActive, setTitle, unmount }`
- ส่งออกโดยระบุชื่อ `timelineHydrate(root, pop_dom, onPick)`: จัดการ์ดที่ไฮไลต์บนมือถือให้อยู่ตรงกลางและติดตั้งลิ้นชักเก็บถาวรให้กับปุ่มเรียกใช้ คืนค่าฟังก์ชันยกเลิกการติดตั้ง
