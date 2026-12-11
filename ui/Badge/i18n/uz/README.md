# Hisob belgilari va holat pilulasi uslublari

Toza uslubdagi minimal pilula belgi (`.Badge`), standart ravishda teng enli raqamlar joylashuviga ega, ichki odatiy, asosiy rangli, muvaffaqiyat va ogohlantirish semantik variantlarini o'z ichiga oladi.

## Ishlatish misoli

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Uslub sinflari tavsifi

- `.Badge`: asosiy kulrang yumaloq burchakli hisob pilulasi, `tabular-nums` orqali teng enli raqamlar yoqilgan
- `.Badge.Main`: asosiy ko'k rangli yengil shaffof holat belgisi
- `.Badge.Ok`: yashil rangli yengil shaffof ijobiy belgi
- `.Badge.Err`: qizil rangli yengil shaffof ogohlantirish belgisi
