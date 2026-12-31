# Sguab sìos gus falach, sguab suas gus nochdadh

Èist ri stiùir an t-suidheachain-sguaba, agus le criathar dìon-creathaidh, brosnachaidh e staid falaichte no nochdadh na bàra-nàbaidh no na bàra-innealan snàmh.

## Prìomh phuingean ceangail

Na paramadairean riatanach: an conas-sgrolaidh agus `onChange(hidden, floated)`. Bidh `offset` a' dearbhadh far an tòisich an snàm, agus `delta` a' dearbhadh dè cho fada 's a dh'fheumas an sgroladh a dhol mus atharraich an t-sealltainn no an falaichteas. Cha thèid an call-back a bhrosnachadh ach nuair a dh'atharraicheas an staid; nuair a dh'fhàgas tu an duilleag, gluais an gnìomh-dì-cheangail a chaidh a thilleadh.

## Eisimpleir cleachdaidh

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Paramadairean agus luachan tilleadh

- `scroll_view`：eileamaid an t-suidheachain airson èisteachd ris an sguabadh
- `onChange(hide)`：call-aire nuair a dh'atharraicheas an staid; cuir `true` airson falach le sguabadh sìos, agus `false` airson nochdadh le sguabadh suas
- `offset = 48`：criathar sàbhailteachd aig a' mhullach; ma tha an t-astar-sguaba nas lugha na an luach seo, cumaidh e ri fhaicinn an-còmhnaidh
- `delta = 6`：criathar ceum-dìon-creathaidh; sgriobas e creathaidhean beaga gus casg a chur air soilleireachadh tric
- Thilleas e gnìomh glanaidh `unmount()` airson an èisteachd-sguaba a sgrios
