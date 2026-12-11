# Tab almashtirish komponenti (uzluksiz ichkari chambarlar va doimiy saqlashni qoʻllab-quvvatlaydi)

Koʻp platformali tab paneli komponenti, sof navigatsiya almashtirishni, funksional dinamik tablarni va kontent paneli bilan uzluksiz ichkari chambarli tab koʻrinishini qoʻllab-quvvatlaydi.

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
- `item_li`：вкладкалар конфигурацияси массиви `[[val, label, renderPanel?], ...]`, бунда `label` сатр ёки функция бўлиши мумкин
- `active_val`：дефолт танланган элемент қиймати
- `onChange(val)`：танланган элемент ўзгарганда ишга тушадиган колбэк
- `store_key`：ихтиёрий `localStorage` да сақлаш калити номи
- qaytaradi `[setVal, setLabels, unmount]`： faol almashish funksiyasi, yorliq matnini joyida yangilash funksiyasi va tozalash funksiyasi
