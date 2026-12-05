# Шошны хуудас солих компонент (сонгох боломжтой панель болон локаль тогтвортой хадгалалтыг дэмждэг)

Платформын хооронд ажилладаг шошны багцын компонент бөгөөд зөвхөн навигацийн шошны солилцоо болон агуулгатай панел бүхий шошны үзэлтийг дэмждэг.

## Хэрэглээний жишээ

```js
import Tab from './Tab/_.js'
import { $txt } from '@webc.site/web'

const [setVal, unmount] = Tab(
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

## Параметр ба буцаах утга

- `dom`: суурь нодыг холбоно
- `item_li`: нэр тохиргооны массив `[[val, label, renderPanel?], ...]`, эндээс `label` нь мөр эсвэл функц дэмжинэ
- `active_val`: анхнаас сонгогдсон зүйлийн утга
- `onChange(val)`：сонгосон зүйл өөрчлөгдөх үед ажиллах callback
- `store_key`：сонголтоор `localStorage`-д хадгалах түлхүүрийн нэр
- `[setVal, unmount]`-г буцаана：идэвхтэй солих функц ба цэвэрлэх функц
