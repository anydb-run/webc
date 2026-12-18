# Навигатсияи нақшарии муҳтавои мақола

Компоненти нақшарии шиновар дар тарафи рост, ки бар асоси таркиби `Menu` ва `scrollSpy` сохта шудааст; сканкунии худкори сарлавҳаҳои дорои `id` аз контейнери мақола, равшанкунии пайваста ҳангоми скролл ва гидрататсияи мустақими каталоги статикии SSG-ро дастгирӣ мекунад.

## Мисоли истифода

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR: сканкунӣ ва рендеринги худкор
const [setSource, setTitle, unmount] = Toc(aside, 'Мундариҷа', spyScan(article_el))

// SSG: гидрататсияи статикӣ
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Параметрҳо ва экспортҳо

- Содиршавии пешфарз `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` ҳамчун массиви `[[id, label, level, el?], ...]` собит аст, бо баромади `spyScan` мувофиқат мекунад, `[setSource, setTitle, unmount]`-ро бармегардонад; барои скани аз контейнэр, аввал `spyScan(container)`-ро иҷро кунед.
- Экпорти номгузорӣшуда `tocHydrate(root, scroll_view = window, offset = 110)`: гиреҳҳои `.Menu.Toc`-и рендеринги статикиро идора карда, равшанкунии ҳангоми скроллро ба онҳо пайваст мекунад; функсияи беҳдоштро бармегардонад
