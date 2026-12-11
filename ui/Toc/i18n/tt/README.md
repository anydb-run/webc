# Мәкалә эчтәлегенә навигация

`Menu` һәм `scrollSpy` комбинациясенә нигезләнгән уң якта йөзүче эчтәлек компоненты; ул мәкалә контейнерындагы `id` булган башлыкларны автоматик сканерлый, скроллау белән бәйле ялтыратуны тәэмин итә һәм SSG статик эчтәлеген турыдан-туры гидратацияли.

## Куллану мисалы

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// CSR режимында автоматик сканерлау һәм рендеринг
const [setSource, setTitle, unmount] = Toc(aside, 'Эчтәлек', article_el)

// SSG режимында статик гидратация
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Параметрлар һәм экспортлар

- Дәү импорты `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` контейнер элементы яки `[[label, id, level], ...]` форматындагы массив кабул итә; `[setSource, setTitle, unmount]` кайтара.
- Исемен белән экспортланган `tocHydrate(root, scroll_view = window, offset = 110)`: статик рендерингтагы `.Menu.Toc` төеннәрен идарәгә ала һәм скроллау ялтыратуын бәйли; юк итү функциясен кайтара.
