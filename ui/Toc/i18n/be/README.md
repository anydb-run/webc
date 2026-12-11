# Навігацыя па змесце артыкула

Кампанент плаваючага змесця справа, заснаваны на спалучэнні `Menu` і `scrollSpy`, які падтрымлівае аўтаматычнае сканаванне загалоўкаў з `id` у кантэйнеры артыкула, сінхронізацыю вылучэння пры пракручванні, а таксама гідратацыю статычнага змесця пры SSG.

## Прыклад выкарыстання

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// Аўтаматычнае сканаванне і рэндэрынг пры CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Змест', article_el)

// Статычная гідратацыя пры SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Параметры і экспарты

- Экспарт па змаўчанні `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` можа быць элементам кантэйнера або масівам `[[label, id, level], ...]`, вяртае `[setSource, setTitle, unmount]`
- Іменаваны экспарт `tocHydrate(root, scroll_view = window, offset = 110)`: перахоплівае вузел `.Menu.Toc` статычнага рэндэрынгу і прывязвае да яго вылучэнне пры пракручванні, вяртае функцыю размонтавання
