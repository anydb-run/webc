# Subtitolo de blua-ringa sekcio

Malpeza sekcia titolo markita per blua malplena ringo `#0071e3`, subtenanta fiksadon de aldonaj kontroliloj en la dekstra fendo.

## Ekzemplo de uzo

```js
const [setTitle, unmount] = O(section_el, 'Kompona dokumentaro')
```

## Parametroj kaj revenaj valoroj

- `dom`: la gastiga nodo por muntado
- `title`: titola teksto
- `rightRender(extra)`: opcia funkcio por rendi la dekstran fendon, povas revenigi purigan funkcion
- Revenigas `[setTitle, unmount]`: titol-ĝisdatiga funkcio kaj malmuntiga puriga funkcio
