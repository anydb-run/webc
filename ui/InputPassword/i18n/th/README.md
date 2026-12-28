# ช่องป้อนรหัสผ่านที่สามารถแสดงรหัสผ่านได้

รัน `webc add InputPassword`。คอมโพเนนต์นำ [Input](https://webc.site/zh/ui/Input) กลับมาใช้ใหม่ ทั้งป้ายกำกับแบบลอยและช่องป้อนข้อมูลแบบเนทีฟ คลิกไอคอนรูปตาทางขวาเพื่อสลับการแสดงผลและซ่อน โดยยังคงค่าที่ป้อนและตำแหน่งเคอร์เซอร์ไว้。

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('รหัสผ่านใหม่', 'กรุณาป้อนรหัสผ่านใหม่')
```

- `InputPassword(dom, value?, cls?)` ซ่อนรหัสผ่านเป็นค่าเริ่มต้น ค่าเริ่มต้นเป็นค่าว่าง `cls` รองรับ [สไตล์ Input](https://webc.site/zh/ui/Input) เช่น `Sm` `Err`。
- การเข้าสู่ระบบใช้ `current-password` เป็นค่าเริ่มต้น เมื่อลงทะเบียนหรือรีเซ็ตรหัสผ่าน ให้ตั้งค่า `input.autocomplete` เป็น `new-password`。
- `init(label, hint?)` อัปเดตป้ายกำกับและข้อความแจ้งเตือนโฟกัสในครั้งเดียว หากไม่ระบุข้อความแจ้งเตือน จะล้างข้อความเตือนเดิม สามารถเรียกใช้ภายใน callback ของ `$i18n` ข้อความอ่านหน้าจอของปุ่มแสดงรหัสผ่านคอมโพเนนต์จะอัปเดตเอง。
- เมื่อตั้งค่า `input.disabled = true` ปุ่มแสดงรหัสผ่านจะซ่อน เรียก `unmount()` เพื่อล้างรหัสผ่าน ลบโหนดและตัวฟังเหตุการณ์。
