# Teideal beag roinne cearcall gorm

Teideal roinne aotrom air a chomharrachadh le cearcall fhalamh gorm `#0071e3`, a leigeas le slocan smachd a bharrachd a cheangal air an taobh deas.

## Eisimpleir cleachdaidh

```js
const [setTitle, unmount] = O(section_el, 'Dòc cùis-phàirtean')
```

## Paramadairean is luachan tilleadh

- `dom`: Nod-àrd-ùrlair airson ceangal
- `title`: Teacsa an teidil
- `rightRender(extra)`: Gnìomh taisbeanaidh roghnach don sloc air an taobh deas, a dh'fhaodas gnìomh glanadh a thoirt air ais
- Tilleadh `[setTitle, unmount]`: Gnìomh ùrachaidh an teidil is gnìomh glanadh airson a dhì-cheangal
