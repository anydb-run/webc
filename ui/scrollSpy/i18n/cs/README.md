# Sledování zvýraznění kotvících bodů při rolování

Lehký čistě JS posluchač rolování, který v reálném čase vypočítává index aktuálně přečteného nadpisu v oblasti zobrazení nebo rolovacím kontejneru a automaticky zvýrazňuje položky v postranním panelu; zároveň nabízí nástroj pro automatické skenování nadpisů `spyScan`.

## Klíčové body napojení

Předávejte uzly nadpisů seřazené podle pořadí čtení a funkci `onActive(index, el)`. Při navázání vazby se okamžitě synchronizuje aktuální položka, později se volá pouze při změně vybrané položky. Po přestavbě hlavního obsahu se nejprve odstraní staré posluchače, poté se vazba znovu naváže pomocí nového seznamu nadpisů.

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

- Výchozí export `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: `target_li` je pevně nastaven jako pole prvků, sleduje událost posouvání `scroll_view` a při změně indexu vyhovujícího prvku zavolá `onActive(idx, el)`. Vrací funkci pro vyčištění `unmount()`.
- Nazvaný export `spyScan(container, sel = 'h2[id], h3[id]')`: skenuje prvky nadpisů s `id` v daném kontejneru a vrací `[[id, text, level, el], ...]`
