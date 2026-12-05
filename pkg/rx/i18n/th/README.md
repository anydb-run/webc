# @webc.site/rx

ไลบรารี primitive แบบ reactive เบาบางสำหรับ functional components ซึ่งเน้นการคืนค่าเป็น array แทน class instance

มี state container แบบ mutable `val`, ค่า derived จากหลายแหล่ง `calc` และการ bind ผลข้างเคียง `bind` โดยทั้งแพ็กเกจมีความยาวเพียง 30 บรรทัดและไม่มีการพึ่งพาภายนอก

## การใช้

ตัวอย่างมาจาก [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js):

```js
import { bind, calc, val } from '@webc.site/rx'

// สร้างค่า reactive [ฟังก์ชันอ่าน, ฟังก์ชันเขียน, ฟังก์ชัน subscribe] และค่า derived calculation
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// อัปเดต source state จะกระตุ้นให้คำนวณ derived ใหม่และเรียก callback ที่ bind ไว้โดยอัตโนมัติ
countSet(3)

// ทำความสะอาดการ bind ผลข้างเคียงและ listener ของ derived
unBind()
stopCalc()
```

## API

### val

`val(init)` สร้าง state container และคืนค่าเป็น triple `[get, set, sub]`:

- `get()`: อ่านค่า state ปัจจุบัน
- `set(next)`: ลบข้อมูลซ้ำด้วยการเปรียบเทียบผ่าน `Object.is`; เมื่อค่าเปลี่ยนจะแจ้ง subscriber ทุกตัวและคืนค่าใหม่
- `sub(fn)`: ลงทะเบียน callback การเปลี่ยนแปลง `fn(cur)` คืนฟังก์ชันยกเลิก subscription `() => boolean`

### calc

`calc(dep_li, fn)` สร้างค่า reactive แบบ read-only จาก array ของ source ที่ขึ้นต่อ คืนค่าเป็น triple `[get, stop, sub]`:

- `dep_li`: รายการ state ที่ขึ้นต่อ แต่ละรายการเป็น source แบบ reactive ในรูปแบบ `[get, ..., sub]`
- `fn(...values)`: ฟังก์ชันบริสุทธิ์ที่รับค่าปัจจุบันของแต่ละ dependency และคำนวณผลลัพธ์ derived
- `stop()`: ยกเลิก subscription ต่อ upstream dependencies ทั้งหมดในครั้งเดียว เรียกได้เมื่อ unmount component

### bind

`bind(src, fn)` เรียก `fn(src[0]())` ทันทีด้วยค่าปัจจุบัน จากนั้น subscribes การเปลี่ยนแปลงถัดไป

คืนฟังก์ชันยกเลิก subscription สามารถประกอบเข้ากับการทำความสะอาด `unmount()` ของ component ได้โดยตรง
