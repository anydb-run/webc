# Макала мазмунуна навигация

`Menu` жана `scrollSpy` компоненттеринин айкалышына негизделген оң жакта калкып жүргөн мазмун компоненти; макала контейнеринен `id` белгиси бар баш беттерди автоматтык түрдө сканерлөөнү, скроллдоо менен байланышкан белгилөөнү жана SSG статикалык мазмунун түздөн-түз гидратациялоону колдойт.

## Колдонуу мисалы

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR автоматтык сканерлөө жана рендерлөө
const [setSource, setTitle, unmount] = Toc(aside, 'Мазмуну', spyScan(article_el))

// SSG статикалык гидратация
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Параметрлер жана экспорттор

- Демейкиндеги экспорт `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` туруктуу түрдө `[[id, label, level, el?], ...]` массиви болуп саналат жана `spyScan` чыгуу маалыматына дал келет, `[setSource, setTitle, unmount]` кайтарат; контейнерди сканерлөө зарыл болсо, адегенде `spyScan(container)` чакыруу керек
- Аталган экспорт `tocHydrate(root, scroll_view = window, offset = 110)`: статикалык рендерленген `.Menu.Toc` түйүнүн башкарып, скроллдоо белгилөөсүн байланыштырат жана ажыратуу функциясын кайтарат
