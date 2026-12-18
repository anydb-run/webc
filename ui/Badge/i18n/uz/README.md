# Hisob belgilari va holat pilulasi uslublari

Sof uslubdagi shisha mikro dorivor pilula belgisi (`.Badge`), `.BtnC`/`.BtnP` bilan bir xil shisha yuz (`--bg-ctl`), ipkabi chegaralar va yumshoq soyadan foydalanadi; standartda teng enli raqamlar joylashuvi ishlatiladi, o'zida oddiy, asosiy rangli, muvaffaqiyatli va ogohlantiruvchi semantik variantlari mavjud.

## Ishlatish misoli

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Uslub sinflari tavsifi

- `.Badge`: asosiy shisha hisob pilulasi (`20px` balandlik), `tabular-nums` teng enli raqamlari yoqilgan
- `.Badge.Main`: asosiy rangli chegarali matnli belgi
- `.Badge.Ok`: yashil chegarali matnli belgi
- `.Badge.Err`: qizil chegarali matnli belgi
