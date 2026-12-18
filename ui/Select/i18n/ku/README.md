# Hilbijêrê daketî yê şûşeya şil

Kontrola hilbijêrê daketî ya veqetandî yê şûşeya mat, ku bi fonksiyoneke saf hatiye çêkirin; piştgirî dide nûkirina dinîmîk a nivîsên vebijarkan di dema xebatê de, guhertin bi tîpên aliyî yên klavyeyê û girtin bi klîkeke derveyî.

## Mînaka bikaranînê

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  [
    ['bun', 'bun'],
    ['npx', 'npx'],
    ['deno', 'deno']
  ],
  'bun',
  (val) => console.log(val)
)
```

## Parametre û nirxên vegerandî

- `dom`: girêdana hostê ya veqetandî
- `opt_li`: lîsteya tuple-yên vebijarkan `[[value, label, meta?], ...]`, `meta` nivîsa alîkar a li aliyê rastê ye ku bi rengê sivik tê nîşandan, wek hejmara beşan; hejmar bi tîpên monospace binivîsin
- `val`: nirxa bingehîn a hilbijartî
- Girêkên vebijarkan xwedî `data-val` (nirx), `.OptTxt` (nivîs) û `.OptMeta` (nivîsa alîkar) ya vebijarkî ne; ev dihêle ku piştî klonekirinê li gorî DOMê ji nû ve werin avakirin (rehydrate)
- `onChange(val)`: bixistina vegerandinê ya guherîna vebijêrkê
- `{ setVal, getVal, setOpts, unmount }` vedigerîne: fonksiyonên danîna nirxê, standina nirxê, nûkirina dinîmîk a vebijarkan û rakirin û paqijkirinê
