# Нийтлэлийн агуулгын хүснэгтийн навигаци

`Menu` болон `scrollSpy`-ийн хослолоор бүтээсэн баруун талд хөвж буй агуулгын хүснэгтийн компонент бөгөөд нийтлэлийн контейнерээс `id` бүхий гарчигуудыг автоматаар скан хийж илрүүлэх, гүйлгэхэд уялдаа өнгөөр онцлог болгох, мөн SSG-ийн статик хүснэгтийг шууд гидратлах боломжтой。

## Хэрэглээний жишээ

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR-ийн автоматаар скан хийж рендерлэх
const [setSource, setTitle, unmount] = Toc(aside, 'Агуулга', spyScan(article_el))

// SSG-ийн статик гидратаци
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Параметр болон экспортууд

- Зуучлан экспорт `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` нь `[[id, label, level, el?], ...]` массив болж тогтоогддог, `spyScan`-ийн гаргасан үр дүнтэй ижил, `[setSource, setTitle, unmount]`-г буцааж өгнө; контейнерээс скан хийх шаардлагатай бол эхлээд `spyScan(container)`-г дуудах хэрэгтэй
- Нэртэй экспорт `tocHydrate(root, scroll_view = window, offset = 110)`：статик рендерлэлтийн `.Menu.Toc` зангилааг хүлээн авч гүйлгэхэд өнгөөр онцлог болгохыг холбоно，унтраах функцийг буцааж өгнө
