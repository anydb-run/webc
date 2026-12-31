# คืบหน้าแอนิเมชันและอีซิง

คำนวณ glyph, position และ opacity บน timeline เดียวกัน เพียง import function ตามต้องการ ไม่ต้องใช้ canvas หรือ graphics device.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` จำกัดค่าให้อยู่ระหว่าง 0 ถึง 1 เมื่อเรียก `smooth(x)` กับค่าในช่วงนี้ การเปลี่ยนแปลงจะค่อยลงที่ทั้งสองปลาย.
- `progress(x, start, end)` คืนค่า linear progress ที่จำกัดไว้ระหว่าง 0 ถึง 1 `ramp` รับ param เดียวกัน คืนค่า smooth progress สลับค่า start กับ end เพื่อเล่นกลับ เมื่อค่าทั้งสองเท่ากัน progress จะกระโดดจาก 0 เป็น 1 ทันที.
- `press(x, start, end, power = 2.2)` คืนค่าความคืบหน้าการบีบอัดแบบเร่งยกกำลัง ช่วงต้นค่อยเริ่มต้น ช่วงท้ายเร่งเข้าสู่ตำแหน่ง `power` ยิ่งสูง การชนก่อนเข้าที่จะยิ่งกระชับ。
- `settle(t, damping = 18, freq = 34)` คืนค่าพัลส์สัญญาณไซน์แบบหน่วงหลังจุดสัมผัส `t <= 0` คืน 0 เหมาะสำหรับซ้อนทับการจมเล็กน้อยเมื่อเข้าที่หรือการเด้งกลับ。
- `mix(a, b, u)` interpolate ตามสัดส่วน เมื่อสัดส่วนเกินช่วง 0 ถึง 1 จะ extrapolate ต่อไปในทิศทางเดิม.
- `follow(from, to, rate, dt, eps = 0)` เข้าใกล้ target แบบ exponential ตามจำนวนวินาทีที่ผ่านไป (`dt`) `rate` ที่เป็นบวกยิ่งมาก ยิ่ง follow ได้เร็ว เมื่อส่ง `eps` ที่เป็นบวก จะคืนค่า target ทันทีเมื่อระยะที่เหลือต่ำกว่าค่านี้ ทำให้หยุด refresh ได้สะดวก.
- `TURN` แทนจำนวนเรเดียนของหนึ่งรอบเต็ม.

Function ไม่ save playback state, ไม่สร้าง timer, ไม่ต้อง unload.
