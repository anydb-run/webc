# Ufuatiliaji wa Kuangazia Vifungo vya Kusonga

Kikikilizi cha kusonga cha JS safi na kidogo, kinakokotoa kwa wakati halisi index ya vichwa vinavyofikiwa kwa sasa ndani ya viewport au container inayosonga, na kuendesha kuangazia kiotomatiki kwa orodha ya maudhui ya upande; pia hutoa zana ya kutambua vichwa kiotomatiki `spyScan`.

## Mada kuu za muunganiko

Ingiza nodi za kichwa zilizopangwa kwa mpangilio wa kusoma pamoja na `onActive(index, el)`. Wakati wa kuunganisha, kipengele cha sasa huchanganyishwa mara moja; baadaye, ongozishe tena tu kipengele kilichoguswa kinapobadilika. Baada ya maudhui makuu kurekebishwa, kwanza ondoa usikilizaji wa zamani, kisha uunganishe upya kwa orodha mpya ya vichwa.

## Mfano wa Matumizi

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Vigezo na Utoaji

- Kwa kawaida hutolewa `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`：`target_li` huwa marudio ya vipengele, hupokea matukio ya kuteleza ya `scroll_view`, na wakati indeksi ya kipengele kilichokidhi matakwa inapobadilika, hurejesha `onActive(idx, el)`; hurejesha pia utendaji wa uondoaji `unmount()`
- Utoaji lenye jina `spyScan(container, sel = 'h2[id], h3[id]')`: huchunguza elementi za vichwa zenye `id` ndani ya container, na kurejesha `[[id, text, level, el], ...]`
