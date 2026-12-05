# คอมโพเนนต์สลับแท็บ (รองรับพาเนลแบบเลือกได้และการจัดเก็บข้อมูลถาวรในเครื่อง)

คอมโพเนนต์แถบแท็บข้ามแพลตฟอร์ม รองรับทั้งการสลับแท็บเพื่อนำทางล้วนๆ และมุมมองแท็บพร้อมพาเนลเนื้อหา

## ตัวอย่างการใช้งาน

```js
import Tab from './Tab/_.js'
import { $txt } from '@webc.site/web'

const [setVal, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## พารามิเตอร์และค่าส่งกลับ

- `dom`: โหนดโฮสต์สำหรับเชื่อมต่อ
- `item_li`: อาร์เรย์การกำหนดค่าแท็บ `[[val, label, renderPanel?], ...]` โดยที่ `label` รองรับทั้งสตริงหรือฟังก์ชัน
- `active_val`: ค่าของรายการที่เลือกโดยค่าเริ่มต้น
- `onChange(val)`: ฟังก์ชันเรียกกลับเมื่อค่ารายการที่เลือกเปลี่ยนแปลง
- `store_key`: ชื่อคีย์การจัดเก็บข้อมูลถาวรใน `localStorage` (ไม่บังคับ)
- ส่งกลับ `[setVal, unmount]`: ฟังก์ชันสลับรายการด้วยตนเองและฟังก์ชันล้างข้อมูล
