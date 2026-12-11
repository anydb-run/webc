# Навигација низ содржината на статијата

Компонента за флотирана содржина на десната страна, заснована на комбинација од `Menu` и `scrollSpy`, која автоматски ги скенира насловите со `id` од контејнерот на статијата, синхронизира истакнување при скролање и директно хидрира статички каталог при SSG.

## Пример за употреба

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// CSR: автоматско скенирање и рендерирање
const [setSource, setTitle, unmount] = Toc(aside, 'Содржина', article_el)

// SSG: статичко хидрирање
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Параметри и извози

- Подразбиен извоз `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` прифаќа контејнерски елемент или `[[label, id, level], ...]`, враќа `[setSource, setTitle, unmount]`
- Именуван извоз `tocHydrate(root, scroll_view = window, offset = 110)`: презема статички рендирани чворови `.Menu.Toc` и ги поврзува со истакнување при скролање, враќајќи функција за отстранување
