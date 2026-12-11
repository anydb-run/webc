# Sledování zvýraznění kotvících bodů při rolování

Lehký čistě JS posluchač rolování, který v reálném čase vypočítává index aktuálně přečteného nadpisu v oblasti zobrazení nebo rolovacím kontejneru a automaticky zvýrazňuje položky v postranním panelu; zároveň nabízí nástroj pro automatické skenování nadpisů `spyScan`.

## Příklady použití

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Parametry a exporty

- Výchozí export `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: poslouchá události rolování v `scroll_view` a při změně indexu shodného prvku volá zpětné volání `onActive(idx, el)`; vrací funkci pro úklid `unmount()`
- Nazvaný export `spyScan(container, sel = 'h2[id], h3[id]')`: skenuje prvky nadpisů s `id` v daném kontejneru a vrací `[[id, text, level, el], ...]`
