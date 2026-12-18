# การติดตามและไฮไลต์จุดยึดเมื่อเลื่อน

ตัวฟังเหตุการณ์การเลื่อนแบบไลต์เวตที่ใช้ JS ล้วนๆ คำนวณดัชนีหัวข้อที่กำลังอ่านอยู่ใน viewport หรือคอนเทนเนอร์ที่เลื่อนได้แบบเรียลไทม์ เพื่อบังคับให้สารบัญด้านข้างไฮไลต์อัตโนมัติ พร้อมเครื่องมือสแกนหัวข้ออัตโนมัติ `spyScan`

## ตัวอย่างการใช้งาน

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## พารามิเตอร์และการส่งออก

- export แบบ default `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: `target_li` จะเป็น array ของ element เสมอ รับฟังเหตุการณ์ scroll ของ `scroll_view` และเรียก callback `onActive(idx, el)` เมื่อ index ของ element ที่ตรงเปลี่ยน คืนค่าเป็นฟังก์ชันล้าง `unmount()`
- การส่งออกแบบระบุชื่อ `spyScan(container, sel = 'h2[id], h3[id]')`: สแกนองค์ประกอบหัวข้อที่มี `id` ภายในคอนเทนเนอร์ ส่งคืน `[[id, text, level, el], ...]`
