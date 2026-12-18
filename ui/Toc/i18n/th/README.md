# การนำทางโครงร่างสารบัญของบทความ

ส่วนประกอบสารบัญแบบลอยด้านขวาที่ทำงานร่วมกันระหว่าง `Menu` และ `scrollSpy` รองรับการสแกนหัวข้อที่มี `id` จากคอนเทนเนอร์บทความโดยอัตโนมัติ การไฮไลต์ที่เชื่อมโยงกับการเลื่อนหน้าจอ และการไฮเดรตสารบัญแบบสถิตสำหรับ SSG โดยตรง

## ตัวอย่างการใช้งาน

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// การสแกนและเรนเดอร์อัตโนมัติสำหรับ CSR
const [setSource, setTitle, unmount] = Toc(aside, 'สารบัญ', spyScan(article_el))

// การไฮเดรตแบบสถิตสำหรับ SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## พารามิเตอร์และค่าส่งคืน

- export โดยค่าเริ่มต้น `Toc(dom, title, src, scroll_view = window, offset = 110)`：`src` จะคงเป็นอาร์เรย์แบบ `[[id, label, level, el?], ...]` ซึ่งสอดคล้องกับผลลัพธ์ของ `spyScan` และคืนค่า `[setSource, setTitle, unmount]` หากต้องการสแกนจากคอนเทนเนอร์ ให้เรียกใช้ `spyScan(container)` ก่อน
- ค่าส่งคืนแบบระบุชื่อ `tocHydrate(root, scroll_view = window, offset = 110)`: เข้าควบคุมโหนด `.Menu.Toc` ที่เรนเดอร์แบบสถิตและผูกไฮไลต์การเลื่อนหน้าจอ พร้อมส่งคืนฟังก์ชันยกเลิกการติดตั้ง
