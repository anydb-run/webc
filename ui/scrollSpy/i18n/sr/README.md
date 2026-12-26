# Праћење и истицање скрол анкере

Лаган чисти JS слушалица за скроловање која у реалном времену израчунава индекс наслова на који се тренутно чита у видном пољу или контејнеру за скроловање и аутоматски истиче одговарајући унос у бочној табљи садржаја; такође пружа алат за аутоматско скенирање наслова `spyScan`.

## Кључне тачке интеграције

Проследите чворове наслова поређане редоследом читања и `onActive(index, el)`. При везивању одмах се синхронизује тренутни елемент, а касније се повратни позив извршава само када се погођени елемент промени. Након реконструкције садржаја, најпре уклоните старе слушалице, а затим поново везите користећи нову листу наслова.

## Пример употребе

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Параметри и извози

- Podrazumevano izvozi `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: `target_li` je fiksno niz elemenata, prati događaj pomeranja `scroll_view` i, kada se indeks pogođenog elementa promeni, poziva `onActive(idx, el)`. Vraća funkciju za čišćenje `unmount()`.
- Именовано извезена функција `spyScan(container, sel = 'h2[id], h3[id]')`: скенира елементе наслова са атрибутом `id` у задатом контејнеру и враћа `[[id, text, level, el], ...]`
