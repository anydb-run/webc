# Side Painéal drathair taobhach

Comhpháirt drathair taobhaigh ghlasaimórfais a shleamhnaíonn amach, le `ui/Scroll` scrolltadh fíorúil agus dúnadh trí mhaisc, eochair gasta Esc agus dúnadh trí ghleas sleamhnaithe ar ghléas soghluaiste.

## Príomhphointí tacsúla

Cuir isteach an t-óstach agus `render(body, close)` chun drathar a chruthú; glaoigh ar `open()` chun é a thaispeáint. Cúlaíonn `close()` an drathar agus coinneoidh sé a chuid ábhar, agus feidhmítear `onClose()` roghnach in aghaidh sin. Chun é a dhíoláithrú go buan, glaoigh ar `unmount()`, agus feidhmítear an loighic glantacháin a thugann an fheidhm renderála ábhair ar ais freisin.

## Úsáid

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Ábhar an drathair'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Paraiméadair

- `dom`: an coimeádán máthair ina gcuirtear nóda an drathair
- `render(body, close)`: fónctan aistrithe don ábhar; féadann sé fónctan glantacháin a thabhairt ar ais
- `side`: an treo ina sleamhnaíonn sé amach; roghanna: `'left'` (réamhshocraithe), `'right'`, `'top'`, `'bottom'`
- `onClose`: fónctan aistrithe a ghníomhachtaítear nuair a dhúnfar é

Faigheann sé ar ais `{ open, close, toggle, isOpen, body, sync, unmount }`.
