# แถบนำทางแบบโปร่งใส ลอยอยู่ และติดด้านบน

แถบนำทางแบบใสไร้ขอบที่มีสล็อตสองด้าน ใช้โทเคนเลย์เอาต์ `Lg` ร่วมกันคือ `--w-max` และ `--pad-x` เพื่อจัดแนวซ้าย-ขวาตรงกับเนื้อหาด้านล่าง รองรับการซ่อนอัตโนมัติเมื่อเลื่อนคอนเทนเนอร์ลง และการลอยขึ้นเมื่อเลื่อนขึ้น พร้อมส่งออก `[onNav, navEmit]` ที่สร้างจาก `rx.hook(true)` สำหรับเชื่อมโยงสถานะภายนอก เช่น `--nav-top` ทั่วทั้งหน้า。

## ตัวอย่างการใช้งาน

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## พารามิเตอร์และการส่งออก

- ส่งออกโดยค่าเริ่มต้น `Nav(dom, scroll_view, onState)`: ทำการเชื่อมต่อสล็อตซ้าย-ขวาและตัวติดตามการแสดงผล/ซ่อนเมื่อเลื่อน คืนค่า `[left, right, unmount]`
- ส่งออกแบบระบุชื่อ `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: ผูกโหนดนำทางที่มีอยู่และแชร์การแจ้งเตือนสถานะแสดงผล/ซ่อน
