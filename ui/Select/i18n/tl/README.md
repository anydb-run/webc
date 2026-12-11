# Liquid glass dropdown selector

Isang custom na pure function na frosted glass floating dropdown control na sumusuporta sa dynamic na pag-update ng text ng mga opsyon sa runtime, pagpapalit gamit ang keyboard direction keys, at pagsara sa pamamagitan ng external click.

## Halimbawa ng paggamit

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Mga parameter at return value

- `dom`：host node kung saan ikakabit
- `opt_li`：listahan ng mga opsyon, sumusuporta sa string array o `[value, label]` na two-dimensional array
- `val`：default na napiling value
- `onChange(val)`：callback kapag nagbago ang napiling opsyon
- Magbabalik ng `{ setVal, getVal, setOpts, unmount }`: mga function para sa pagtatakda ng value, pagkuha ng value, dynamic na pag-refresh ng mga opsyon, at pag-unmount na cleanup function
