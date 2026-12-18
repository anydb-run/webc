# Мәкалә эчтәлегенә навигация

`Menu` һәм `scrollSpy` комбинациясенә нигезләнгән уң якта йөзүче эчтәлек компоненты; ул мәкалә контейнерындагы `id` булган башлыкларны автоматик сканерлый, скроллау белән бәйле ялтыратуны тәэмин итә һәм SSG статик эчтәлеген турыдан-туры гидратацияли.

## Куллану мисалы

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR режимында автоматик сканерлау һәм рендеринг
const [setSource, setTitle, unmount] = Toc(aside, 'Мазмун', spyScan(article_el))

// SSG режимында статик гидратация
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Параметрлар һәм экспортлар

- Баштапкы экспорт `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` — `[[id, label, level, el?], ...]` массивы буларак даими, `spyScan` чыгарылышына туры килә, кайтарыма `[setSource, setTitle, unmount]`; контейнердан сканерлау кирәк булса, башта `spyScan(container)` чакырырга кирәк
- Исемен белән экспортланган `tocHydrate(root, scroll_view = window, offset = 110)`: статик рендерингтагы `.Menu.Toc` төеннәрен идарәгә ала һәм скроллау ялтыратуын бәйли; юк итү функциясен кайтара.
