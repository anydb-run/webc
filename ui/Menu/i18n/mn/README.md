# Таваг дээр суурилуулсан матт хажуугийн навигацийн цэс

Унтрахгүй шилжлэгт шилэн дэвшил хэвтээ хажуу навигацийн самбар (гадны сүүдэргүй), `var(--nav-top, 68px)`-ээр дэвшил хэвтээ навигацийн самбар далдлах/алсаар зэрэгцээ зөөлөн байрлал тохируулж харагдах бүсийн өндрийг хязгаарлах, дотоодын гарын үсэг ялгагч шугам, олон түвшингийн зай (`.L3`) болон өнөөгийн төлөвийн зүүн талын цэнхэр заазуулагчтай, CSR динамик дүрслэл ба SSG алхам алхмаар уусгуулалт дэмжнэ.

## Хэрэглээний жишээ

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Баримт бичиг',
  [
    ['Хурдан эхлэх', '#start', true],
    ['Бичиг баримтын бүтэц', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Аажмаар гидратацилах статик рендерийн DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Параметр ба экспорт

- Мөрдлөгөөний экспорт `Menu(dom, title, item_li, onPick)`: зүйл нь `[label, href, active, level]`, `{ setItems, setActive, setTitle, unmount }` буцаана
- Нэрэмжит экспорт `menuHydrate(root, onPick)`: урьдчилан рендерлэсэн `.Menu` зангилааг шууд хянаж, `[setActive, unmount]` буцаана
