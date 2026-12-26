# Teideal beag roinne cearcall gorm

Teideal roinne aotrom air a chomharrachadh le cearcall fhalamh gorm `#0071e3`, a leigeas le slocan smachd a bharrachd a cheangal air an taobh deas.

## Prìomh phuingean ceangail

Thoir a-mach dìreach `O(dom, title)` gus tiotal fo-earrann a ghineadh. Ma tha feum air putan gnìomh air an taobh dheas, thoir seachad `rightRender(extra)`; thoir a-mach gnìomh dì-cheangailidh nan tachartasan mar thorad gus an glan a' cho-phàirt tiotal a. Nuair a ùraicheas `setTitle(text)` an tiotal, cumaidh e susbaint an taobh dheas.

## Eisimpleir cleachdaidh

```js
const [setTitle, unmount] = O(section_el, 'Dòc cùis-phàirtean')
```

## Paramadairean is luachan tilleadh

- `dom`: Nod-àrd-ùrlair airson ceangal
- `title`: Teacsa an teidil
- `rightRender(extra)`: Gnìomh taisbeanaidh roghnach don sloc air an taobh deas, a dh'fhaodas gnìomh glanadh a thoirt air ais
- Tilleadh `[setTitle, unmount]`: Gnìomh ùrachaidh an teidil is gnìomh glanadh airson a dhì-cheangal
