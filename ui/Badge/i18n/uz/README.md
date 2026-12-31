# Hisob belgilari va holat pilulasi uslublari

Toza stil asosidagi yarim shaffof stakanli mikro pill belgisi (`.Badge`), yengil rangli fon, nozik chetkisi va yuqori qismdagi yumshoq yaltiroq effektlar bilan birga, standart ravishda `11px` tabulyar raqam tartibi qo‘llaniladi; ichki odatiy, asosiy rang, muvaffaqiyat, ogohlantirish va xato – besh xil semantik variant mavjud.

## Integratsiya bo‘yicha asosiy nuqtalar

Uslublarni import qilingach, `Badge` ni hisob tuguniga qo‘shish kifoya. Miqdorni yangilashda matnni bevosita o‘zgartiring, holatni almashtirishda esa `Ok`, `Err` kabi sinflarni almashtiring — dastlabki sozlash yoki obuna bo‘lish shart emas. Holatni rang orqali ifodalashda matnli tushuntirishni ham saqlang.

## Ishlatish misoli

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Uslub sinflari tavsifi

- `.Badge`: asosiy stakanli hisoblash pilli (balandligi `20px`, shrift o‘lchami `11px`), `tabular-nums` tabulyar raqamlari yoqilgan
- `.Badge.Main`: asosiy rangning yengil fon va chetkisi belgisi
- `.Badge.Ok`: yashil rangning yengil fon va chetkisi belgisi
- `.Badge.Warn`: amber rangning yengil fon va chetkisi belgisi
- `.Badge.Err`: qizil rangning yengil fon va chetkisi belgisi
