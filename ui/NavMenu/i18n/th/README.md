# NavMenu เมนูนำทางด้านบนที่ปรับตามขนาดหน้าจอ

บนเดสก์ท็อปจะแสดงลิงก์นำทางแบบแคปซูลกระจกในแนวนอน (รายการที่ใช้งานอยู่จะมีเส้นขอบคู่ไฮไลต์ `.A`) เมื่อความกว้างของ viewport `<= 700px` จะยุบเป็นปุ่มแฮมเบอร์เกอร์ทรงกลมโดยอัตโนมัติ คลิกเพื่อเปิดเมนูลิ้นชักด้านข้าง `ui/Side` รองรับรายการลิงก์ HTML `<a>` ที่เรนเดอร์แบบสถิตแล้วค่อยๆ ทำ hydration ต่อ

## วิธีใช้งาน

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// การเรนเดอร์ฝั่งไคลเอนต์
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['หน้าแรก', '/zh/', true],
    ['เอกสาร', '/zh/doc/dev', false],
    ['คอมโพเนนต์', '/zh/ui/', false]
  ],
  document.body
)

// SSG HTML สถิตแบบ hydration ค่อยๆ (คงแท็ก <a> ไว้เพื่อ SEO โดยตรง)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## คุณสมบัติ

- `.NavList > .NavLink` บนเดสก์ท็อปและ `.NavDrawer > .NavLink` ในลิ้นชักมือถือใช้สถานะเดียวกัน
- สถานะที่ใช้งาน `.A` ใช้เอฟเฟกต์กระจก (glassmorphism) พร้อมเส้นขอบคู่ `3px double`
- รองรับทั้งการเรนเดอร์ล่วงหน้าด้วย SSG และการเรนเดอร์ฝั่งไคลเอนต์บนเว็บ
