# Tab almashtirish komponenti (uzluksiz ichkari chambarlar va doimiy saqlashni qoʻllab-quvvatlaydi)

Kўp platformali yorliqlar paneli komponenti, faqat navigatsiya almashtirish, maxsus yorliq renderlash va kontent panellarga ega silliq ichki burchakli vkladka ko'rinishini qo'llab-quvvatlaydi.

Faqat qisqa pastki chiziq belgilar paneli kerak bo‘lsa, [TabLine](https://webc.site/zh/ui/TabLine) dan foydalaning. Ikkalasi ham tanlangan holat va klaviatura boshqaruvlarini bir xil ishlatadi. Chap va o‘ng strelka tugmalari aylanib almashtiradi, `Home` va `End` esa boshiga yoki oxiriga o‘tkazadi.

## Integratsiya nuqtalari

Har bir element kamida qiymat va belgiga ega bo‘lishi kerak. Mazmunni moslashtirish zarur bo‘lsa, `renderPanel(panel)` va `labelRender(button)` ni yuboring. `setVal(value)` qiymat o‘zgarganda standart ravishda `onChange(value)` ni ishga tushiradi; faqat interfeysni sinxronlashtirish uchun `setVal(value, false)` dan foydalaning. Yechilganda `unmount()` ni chaqiring.

## Ишлатиш мисоли

```js
const [setVal, setLabels, unmount] = Tab(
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

## Параметрлар ва қайтариладиган қийматлар

- `dom`：боғланадиган уй-жой тугуни
- `item_li`: yorliqlar sozlamalari massivi `[[val, label, renderPanel?, labelRender?], ...]`, `label` doim matn (string) bo'ladi, `labelRender(btn)` tugma ichiga maxsus kontent joylashtirish uchun ishlatiladi
- `active_val`：дефолт танланган элемент қиймати
- `onChange(val)`：танланган элемент ўзгарганда ишга тушадиган колбэк
- `store_key`：ихтиёрий `localStorage` да сақлаш калити номи
- Oltinchi parametr `lazy` standart ravishda `false` bo‘ladi. `true` yuborilgach, har bir panel birinchi marta tanlangandagina `renderPanel` bajariladi; undan chiqib keyin qaytganda kiritingan ma’lumotlar saqlanib qoladi. Asinxron yuklash kerak bo‘lsa, panel qaytish funksiyasi to‘g‘ridan-to‘g‘ri [lazyMount](../lazyMount/) ning tozalash funksiyasini qaytarishi mumkin.
- Qaytariladigan qiymat `[setVal, setLabels, unmount]`: faol almashtirish funksiyasi, joy bo'yicha yorliq matnini yangilovchi `setLabels([label, ...])` funksiya va tozalash funksiyasi
