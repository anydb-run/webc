# Hilbijêrê daketî yê şûşeya şil

Kontrola hilbijêrê daketî ya veqetandî yê şûşeya mat, ku bi fonksiyoneke saf hatiye çêkirin; piştgirî dide nûkirina dinîmîk a nivîsên vebijarkan di dema xebatê de, guhertin bi tîpên aliyî yên klavyeyê û girtin bi klîkeke derveyî.

## Xalên sereke yên girêdanê

Bi `[value, label, meta?]` yek hêman tê temsîlkirin. Piştî hilbijartina bikarhêner, `onChange(value)` tê çalak kirin. Bername `setVal(value)` bang dike ku bi awayê standard bêdeng nûve bike; heke ragihandina hevdem pêwîst be, `setVal(value, true)` bişîne. `init(opt_li, val?)` vebijark û nirxa hilbijartî bi awayê hevdem nûve dike; heke nirx neyê diyarkirin, hilbijartina ku hîn jî derbasdar e tê parastin, wekî din hêmana yekem tê hilbijartin. Dema rakirinê, `unmount()` tê bangkirin.

## Mînaka bikaranînê

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Parametre û nirxên vegerandî

- `dom`: girêdana hostê ya veqetandî
- `opt_li`: lîsteya tuple-yên vebijarkan `[[value, label, meta?], ...]`, `meta` nivîsa alîkar a li aliyê rastê ye ku bi rengê sivik tê nîşandan, wek hejmara beşan; hejmar bi tîpên monospace binivîsin
- `val`: nirxa bingehîn a hilbijartî
- Girêkên vebijarkan xwedî `data-val` (nirx), `.OptTxt` (nivîs) û `.OptMeta` (nivîsa alîkar) ya vebijarkî ne; ev dihêle ku piştî klonekirinê li gorî DOMê ji nû ve werin avakirin (rehydrate)
- `onChange(val)`: bixistina vegerandinê ya guherîna vebijêrkê
- `Select(dom, onChange?)` `{ init, setVal, getVal, unmount }` vediger. `getVal()` nirxê heyî dixwîne, `init` jî `onChange` çalak nake.
