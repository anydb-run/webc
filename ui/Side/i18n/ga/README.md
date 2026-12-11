# Side Painéal drathair taobhach

Comhpháirt drathair taobhaigh ghlasaimórfais a shleamhnaíonn amach, le `ui/Scroll` scrolltadh fíorúil agus dúnadh trí mhaisc, eochair gasta Esc agus dúnadh trí ghleas sleamhnaithe ar ghléas soghluaiste.

## Úsáid

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Ábhar an drathair'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Paraiméadair

- `dom`: an coimeádán máthair ina gcuirtear nóda an drathair
- `side`: an treo ina sleamhnaíonn sé amach; roghanna: `'left'` (réamhshocraithe), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: fónctan aistrithe don ábhar; féadann sé fónctan glantacháin a thabhairt ar ais
- `onClose`: fónctan aistrithe a ghníomhachtaítear nuair a dhúnfar é

Faigheann sé ar ais `{ open, close, toggle, isOpen, body, sync, unmount }`.
