# Liquid glass dropdown selector

Isang custom na pure function na frosted glass floating dropdown control na sumusuporta sa dynamic na pag-update ng text ng mga opsyon sa runtime, pagpapalit gamit ang keyboard direction keys, at pagsara sa pamamagitan ng external click.

## Halimbawa ng paggamit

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

## Mga parameter at return value

- `dom`：host node kung saan ikakabit
- `opt_li`: Listahan ng mga tuple ng opsyon `[[value, label, meta?], ...]`, kung saan ang `meta` ay de-emphasized na tulong na teksto sa kanan, tulad ng bilang ng kabanata, na gumagamit ng monospaced na numero
- `val`：default na napiling value
- Ang mga node ng opsyon ay may `data-val` (value), `.OptTxt` (teksto), at opsyonal na `.OptMeta` (tulong na teksto), para mapadali ang muling pag-hydrate ayon sa DOM pagkatapos i-clone
- `onChange(val)`：callback kapag nagbago ang napiling opsyon
- Magbabalik ng `{ setVal, getVal, setOpts, unmount }`: mga function para sa pagtatakda ng value, pagkuha ng value, dynamic na pag-refresh ng mga opsyon, at pag-unmount na cleanup function
