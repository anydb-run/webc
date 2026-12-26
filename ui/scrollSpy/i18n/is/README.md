# Festipunktamerking við rúllun

Léttur hreinn JS-rúllunarhlustari, reiknar í rauntíma út vísitöluna á yfirskriftinni sem nú er lesin innan sjónarhornsins eða rúllutækisins og virkar sjálfvirka merkingu á efnisyfirliti í hliðarstikunni; jafnframt boðið upp á sjálfvirkt yfirskriftayfirferðarverkfæri `spyScan`.

## Lykilatriði við samtengingu

Sendið inn titilhnúta raðaða í lesaröð og `onActive(index, el)`. Við bindingu er núverandi lið samstilltur samstundis, og síðan er aðeins kallað aftur þegar viðkomandi lið breytist. Eftir endurgerð aðalefnis er fyrst fjarlægt gömul hlustun og síðan er nýja titillistanum aftur bundið.

## Notkunardæmi

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Stikar og útflutningur

- Sjálfgefin útflutningur `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: `target_li` er fastur fylki af stökum, fylgist með rúllunartilburðum `scroll_view`, og þegar vísitala viðeigandi staks breytist er `onActive(idx, el)` kallað aftur; skilar hreinsunarfallinu `unmount()`
- Nafngreindur útflutningur `spyScan(container, sel = 'h2[id], h3[id]')`: yfirfara yfirskriftaseindi með `id` innan `container` og skila `[[id, text, level, el], ...]`
