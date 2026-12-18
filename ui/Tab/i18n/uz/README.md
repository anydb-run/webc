# Tab almashtirish komponenti (uzluksiz ichkari chambarlar va doimiy saqlashni qoʻllab-quvvatlaydi)

Kўp platformali yorliqlar paneli komponenti, faqat navigatsiya almashtirish, maxsus yorliq renderlash va kontent panellarga ega silliq ichki burchakli vkladka ko'rinishini qo'llab-quvvatlaydi.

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
- Qaytariladigan qiymat `[setVal, setLabels, unmount]`: faol almashtirish funksiyasi, joy bo'yicha yorliq matnini yangilovchi `setLabels([label, ...])` funksiya va tozalash funksiyasi
