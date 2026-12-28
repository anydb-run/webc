# Dilyn a phwyntio angorion sgrolio

Gwrando sgrolio JS ysgafn a hollol syml, sy'n cyfrifo'n real-amser mynegai'r teitl a ddarllenir ar hyn o bryd o fewn y ffenestr neu'r cynhwysydd sgrolio, gan yrru'r taflen gynnwys ochr i gael ei phwyntio'n awtomatig; darperir hefyd y offeryn sganio teitlau awtomatig `spyScan`.

## Pwyntiau allweddol cysylltu

Cyflwynwch nodau teitlau wedi'u trefnu yn ôl trefn darllen ynghyd â `onActive(index, el)`. Wrth gymhwyso'r cysylltiad, cydamserwch yr eitem gyfredol ar unwaith; ar ôl hynny, galwch y gweithredydd dim ond pan fydd yr eitem weithredol yn newid. Ar ôl ail-lunio'r prif destun, datgysylltwch y gwrandawyr cynharol gyntaf, yna defnyddiwch y rhestr deitlau newydd i ail-gysylltu.

## Enghraifft o ddefnydd

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Paramedrau ac allforio

- Allforio rhagosodedig `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`：`target_li` wedi'i osod yn gyson fel trefniant o elfennau, yn gwrando ar ddigwyddiad sgrolio `scroll_view`, ac pan fydd mynegai'r elfen sy'n cyd-fynd yn newid, yn ad-galu `onActive(idx, el)`, gan ddychwelyd y ffwythiant glanhau `unmount()`
- Allforio enwedig `spyScan(container, sel = 'h2[id], h3[id]')`：sganio elfennau teitl ag `id` o fewn y cynhwysydd, a dychwelyd `[[id, text, level, el], ...]`
