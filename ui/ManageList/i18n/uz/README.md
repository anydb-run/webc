# Ustuvorlik va amallar menyusiga ega ro‘yxat

Ustuvorlik yuqoridan pastga qarab ko‘rsatiladi, bir xil ustuvorlikdagi elementlarning asl tartibi saqlanadi. Joriy hisob yoki asosiy aloqa ma’lumotlarini birinchi satrga qo‘yish uchun mos. Asl ro‘yxat o‘zgartirilmaydi.

```js
const unmount = ManageList(
  dom,
  [['Mira', 2], ['Kai', 1]],
  ([, state]) => state,
  ([name], { row, menu }) => {
    const label = $span(),
      init = menu([[() => select(name)]])
    $txt(label, name)
    $add(row, label)
    init(name, ['Tanlash'])
  }
)
```

`render(item, { row, tools, menu, un_li })` har bir ma’lumot uchun bir marta bajariladi. Asosiy qismni `row` ga, avatar yoki qo‘shimcha tugmalarni `tools` ga joylang. Asboblar bloki bo‘sh bo‘lsa, u avtomatik chiqarib tashlanadi.

`menu([[pick, iconClass?], ...])` [DropMenu](https://webc.site/zh/ui/DropMenu) dan foydalanadi, tanlangandan so‘ng `pick(trigger)` chaqiriladi. Qaytarilgan `init(title, label_li)` matnni joyida yangilash imkonini beradi. Qo‘shimcha tinglovchilar va ichki komponentlarni tozalash funksiyalarini `un_li` ga qo‘shing; sahifadan chiqilganda `unmount()` chaqiriladi.

## Parametrlar va eksportlar

`ManageList(dom, item_li, priority, render)` tozalash funksiyasini qaytaradi.

- `dom` — ulash konteyneri, `item_li` — asl ma’lumotlar massivi, `priority(item)` sonli ustuvorlikni qaytaradi; elementlar yuqoridan pastga qarab barqaror tartibda saralanadi, asl massiv o‘zgartirilmaydi.
- `render(item, context)` har bir ma’lumot uchun kontent yaratadi; `context` tarkibiga `row`, `tools`, `menu` va `un_li` kiradi. `row` — asosiy satr tuguni, `tools` — asboblar bloki tuguni, `un_li` esa tinglovchilar va ichki komponentlarni tozalash funksiyalarini to‘playdi.
- `menu(action_li)` amallar menyusini yaratadi; `action_li` dagi har bir element `[pick, iconClass?]` ko‘rinishida bo‘ladi, DropMenu uchun `init(title, label_li)` boshlang‘ich funksiyasini qaytaradi.
