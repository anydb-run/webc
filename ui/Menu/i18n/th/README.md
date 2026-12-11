# เมนูเนวิเกชันแถบด้านแบบกระจกฝ้าติดบน

แผงนำทางด้านบนและด้านข้างแบบกระจกเหลวไร้รอยต่อ (ไม่มีเงาด้านนอก) โดยใช้ `var(--nav-top, 68px)` เพื่อเชื่อมโยงการยุบ/แสดงของแถบนำทางด้านบนอย่างราบรื่น พร้อมจำกัดความสูงของพื้นที่แสดงผล ภายในมีเส้นแบ่งหัวข้อ การย่อระดับหลายขั้น (`.L3`) และแถบชี้นำสีน้ำเงินด้านซ้ายสำหรับสถานะปัจจุบัน รองรับการเรนเดอร์แบบไดนามิกด้วย CSR และการทำ Progressive Hydration ด้วย SSG

## ตัวอย่างการใช้งาน

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'เอกสาร',
  [
    ['เริ่มต้นใช้งาน', '#start', true],
    ['โครงสร้างไดเรกทอรี', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// ไฮเดรชันแบบก้าวหน้า เรนเดอร์ DOM แบบสถิต
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## พารามิเตอร์และค่าส่งออก

- ค่าส่งออกโดยปริยาย `Menu(dom, title, item_li, onPick)`: รายการหมายถึง `[label, href, active, level]` คืนค่า `{ setItems, setActive, setTitle, unmount }`
- ค่าส่งออกแบบตั้งชื่อ `menuHydrate(root, onPick)`: รับช่วงโหนด `.Menu` ที่เรนเดอร์ล่วงหน้าโดยตรง คืนค่า `[setActive, unmount]`
