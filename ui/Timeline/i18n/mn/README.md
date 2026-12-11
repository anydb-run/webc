# Жилийн бүлэглэл, огнооны карт, цаг хугацааны шугамын навигаци

Блогийн нийтлэлийн жагсаалт болон хувилбарын журналыг хамарсан, дээд хэсэгт наалддаг жилийн цаг хугацааны шугамын навигаци. Ширээний төхөөрөмж дээр гадны сүүдэргүй шингэн шилэн карт болон `3px double` сонголтын хүрээгээр харагдана. Гар утасны төхөөрөмжид (`<= 860px`) автоматаар хэвтээ наалддаг шугам болон `Side` бүрэн архивын таталттай хослуулна. CSR боловсруулалт болон SSG статик гидратацийг дэмжинэ.

## Хэрэглээний жишээ

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Блог',
  [['2026', [['Хөдөлгүүрийн гаралт', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Аажмаар гидратаци хийх статик DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Параметрүүд болон экспортууд

- Өгөгдмэл экспортод `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)` багтана: `{ setGroups, setActive, setTitle, unmount }` буцаана.
- Нэртэй экспортод `timelineHydrate(root, pop_dom, onPick)` багтана: гар утасны дэвсгэр дээр онцолсон картыг төвд байрлуулж, идэвхжүүлэгч товчид архивын таталтыг холбодно. Унтраах функцийг буцаана.
