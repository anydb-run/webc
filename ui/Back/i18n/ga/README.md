# Cnaipe ar ais cruinn gloine mhaola

Cnaipe ar ais cruinn gloine mhaola i gcomhréir le sonraíochtaí na gcnaipe uirlisí uilechoiteannacha, a thacaíonn le gluais na nasc agus le feidhm ar ais saincheaptha ar chliceáil.

## Príomhphointí an tionscnaithe

Ní gá ach `Back(dom, href)` a sheoladh nuair a dhéantar nasc. Nuair a tionscnaítear ród, seol `onTap(event)` freisin; cosófaidh an comhpháirt an ghá ghnáth-eisíghint an naisc, agus cinneoidh an cúlchuir an áit a dtéann sé. I gcás cnaipe amháin, úsáid seoladh folamh. Nuair a bhaintear an nascleanúint, glaoigh ar an bhfeidhm dhíshuiteála a fuairear.

## Sampla úsáide

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Paraiméadair agus luach ar ais

- `dom`: nóid óstach le nascadh
- `href`: seoladh naisc, mar réamhshocrú `'/'`; nuair a thugtar teaghlach carachtar folamh, léirítear mar chnaipe inbhainte
- `onTap(e)`: feidhm ar ais roghnach ar chliceáil
- Luach ar ais: feidhm glanacháin `unmount()`, a bhaint an nóid agus a scaoileadh tuaraisc agus síntí teanga
