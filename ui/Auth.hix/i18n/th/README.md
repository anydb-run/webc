# เมื่อ RPC ต้องการการล็อกอิน ให้เปิดหน้าต่างล็อกอินโดยอัตโนมัติ

รัน `webc add Auth.hix` เพื่อติดตั้ง [Auth](https://webc.site/zh/ui/Auth) และตัวปรับ RPC หากทั้งไซต์ได้เรียกใช้ [api init(url)](https://webc.site/zh/ui/api) ไว้แล้ว เพียงเริ่มต้นการจัดการบัญชีและเลือกวิธีการล็อกอิน ก็ไม่จำเป็นต้องผูกหน้าต่างป๊อปอัปซ้ำ

## การเชื่อมต่อแบบแยกส่วน

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## ค่าที่ส่งกลับของอินเทอร์เฟซบัญชี

ตัวปรับใช้ [อินเทอร์เฟซบัญชีของ Auth](https://webc.site/zh/ui/Auth) โดยตรง เมื่อเชื่อมต่อ RPC ที่สร้างแล้ว ผลลัพธ์หลังจากแต่ละฟังก์ชันสำเร็จมีดังนี้

- `accountLi()` ส่งกลับอาร์เรย์ที่ประกอบด้วย `[uid, name, state, method, account?, avatar?]` หากเป็นรายการว่างส่งกลับ `[]` สำหรับบัญชีบุคคลที่สาม `method` คือ ID ของแพลตฟอร์ม ส่วนชื่อแพลตฟอร์มจะแปลโดย front-end `avatar` ซึ่งเป็นตัวเลือกคือที่อยู่ของรูปโปรไฟล์
- `loginEmail(email, password)` และ `switchAccount(uid)` ส่งกลับ `[uid, name]` การล็อกอินด้วยรหัสผ่านมือถือ ข้อความ SMS และบัญชีบุคคลที่สามก็ใช้รูปแบบนี้เช่นกัน
- `signout(uid)`, `signoutAll()` และ `forget(uid)` ส่งกลับ `ACCEPTED` (1) หากการดำเนินการถูกปฏิเสธส่งกลับ `REJECTED` (0) หากบัญชีไม่ได้ลงทะเบียนขณะล็อกอินส่งกลับ `NOT_REGISTERED` (-1) หากมีข้อยกเว้นในการร้องขอจะโยนทันที

## หน้าต่างป๊อปอัปการล็อกอินและคำร้องขอเดิม

- `authHix()` ผูก `authDialog` เข้ากับ RPC เมื่อสร้างหน้าต่างป๊อปอัปแบบกำหนดเอง ให้เรียก `init(dialog)` ทั้งสองวิธีส่งกลับฟังก์ชันยกเลิกการผูก
- `dialog()` ส่งกลับ `[result, close]` เมื่อล็อกอินสำเร็จ `await result` จะได้ `[uid, name]` เมื่อปิดจะได้ `false` `close()` ปิดเฉพาะส่วน UI เท่านั้น การล็อกอินที่ส่งไปแล้วจะยังคงดำเนินการต่อ
- เมื่อได้รับ `NeedSignin` คำร้องขอแบบพร้อมกันจะใช้หน้าต่างป๊อปอัปเดียวกัน แต่ละคำร้องขอยังคงล้มเหลวตามสถานะเดิม หลังล็อกอินสำเร็จ ฝั่งธุรกิจจะเป็นผู้ตัดสินว่าจะลองใหม่หรือไม่ หากยังไม่ได้เริ่มต้นการจัดการบัญชี จะไม่เปิดหน้าต่างป๊อปอัป
- เมื่อเปลี่ยนไซต์ ให้เรียก `offDialog()` เพื่อปิดหน้าต่างป๊อปอัปและยกเลิกการผูกต่อ จากนั้นเรียก `offEmail()`, `offAccounts()` และ `offRpc()` เพื่อปล่อยการตั้งค่าอื่นๆ
