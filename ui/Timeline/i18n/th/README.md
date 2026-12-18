# การนำทางไทม์ไลน์แบบการ์ดวันที่ตามกลุ่มปี

รายการการ์ดวันที่จัดกลุ่มตามปี สำหรับรายการบทความบล็อกและบันทึกเวอร์ชัน บนเดสก์ท็อปเป็นแถบด้านข้างที่ลอยติดขอบ (sticky sidebar) ส่วนหน้าจอแคบ (`<= 860px`) จะปรับเป็นรายการธรรมดาที่กว้างเท่าหน้าเพจ รองรับทั้งการเรนเดอร์แบบ CSR และการทำให้สแตติกมีชีวิตแบบ SSG

## ตัวอย่างการใช้งาน

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'บล็อก',
  [['2026', [['การเปิดตัวเอนจิน', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// ทำให้ DOM แบบสแตติกมีชีวิตขึ้นทีละส่วน (ติดตั้งตัวกรองแท็กแบบดรอปดาวน์)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## พารามิเตอร์และการส่งออก

- ส่งออกค่าเริ่มต้น `Timeline(dom, title, group_li, onPick, extraRender)`: คืนค่า `{ setGroups, setActive, setTitle, unmount }`
- ส่งออกโดยชื่อ `timelineHydrate(root)`: ทำให้ `.TagFilter` แบบดรอปดาวน์ที่ SSR ส่งออกมาตรง ๆ มีชีวิตขึ้นเป็น `ui/TagFilter` ซ่อนการ์ดที่ไม่ตรงตาม `data-tag` และปีที่ไม่มีการ์ดใด ๆ คืนค่าฟังก์ชันยกเลิกการติดตั้ง
