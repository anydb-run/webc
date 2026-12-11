# Side แผงลิ้นชักด้านข้าง

คอมโพเนนต์ลิ้นชักด้านข้างแบบเลื่อนออกสไตล์กระจกฝ้า ในตัวมีระบบเลื่อนเสมือน `ui/Scroll` การปิดด้วยมาสก์ ปุ่มลัด Esc และท่าทางปัดเพื่อปิดบนมือถือ

## วิธีใช้งาน

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'เนื้อหาลิ้นชัก'
  item.onclick = close
  body.append(item)
})

side.open()
```

## พารามิเตอร์

- `dom`：คอนเทนเนอร์หลักที่จะผูกโหนดลิ้นชัก
- `side`：ทิศทางการเลื่อนออก ตัวเลือก `'left'` (ค่าเริ่มต้น) `'right'` `'top'` `'bottom'`
- `render(body, close)`：ฟังก์ชันอ้างอิงสำหรับเรนเดอร์เนื้อหา สามารถคืนค่าเป็นฟังก์ชันทำความสะอาดได้
- `onClose`：ฟังก์ชันอ้างอิงที่จะทำงานเมื่อปิด

คืนค่า `{ open, close, toggle, isOpen, body, sync, unmount }`
