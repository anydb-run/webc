# เราเตอร์ JSON แบบ_INCREMENTAL สำหรับไคลเอนต์ที่ใช้โปรโตคอลอาร์เรย์ล้วน

ดักจับลิงก์ภายในไซต์ที่มาจากต้นตอเดียวกัน แล้วสลับหน้าโดยไม่รีเฟรชผ่านการโหลดข้อมูลอาร์เรย์ล้วน รองรับยกเลิกงานพร้อมกัน แคชในหน่วยความจำ การดึงข้อมูลล่วงหน้าเมื่อวางเมาส์ การจดจำตำแหน่งการเลื่อน การสลับหน้า 404 ณ ตำแหน่งปัจจุบัน และฮุคความคืบหน้าการโหลด

## ตัวอย่างการใช้งาน

```js
const [go, curState, cacheClear, unmount] = routeInit(
  (pathname, hash) => ['zh', pathname.slice(1) || 'index', hash],
  async (lang, out, signal) => {
    const res = await fetch('/d/' + lang + '/' + out + '.json', { signal })
    if (res.status === 404) return [RT_NOT_FOUND, [5]]
    return [RT_OK, await res.json()]
  },
  async (page_li) => viewLoad(page_li[0]),
  (main_el, [tpl, mount], page_li) => mount(main_el, page_li),
  { main: 'main.SiteMain', prefetch: false }
)
```

## พารามิเตอร์และค่าส่งออก

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: เริ่มต้นใช้งานเราเตอร์และส่งคืน `[go, curState, cacheClear, unmount]`
- ค่ากำหนดแบบไม่บังคับ: `main` (คอนเทนเนอร์หลักหรือ selector, ค่าเริ่มต้น `main.SiteMain`), `skip_li` (ข้ามคำนำหน้า), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- รหัสสถานะ: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- ดัชนีของทูเพิลเส้นทาง: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- ดัชนีของทูเพิลที่ส่งคืน: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
