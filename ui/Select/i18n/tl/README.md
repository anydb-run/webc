# Magaan na native na dropdown selector

Magaan na dropdown control na gumagamit ng transparent na native na `select` na may nakapatong na neutral na glass-like na label, na may natural na pop-up experience sa desktop at mobile.

## Halimbawa ng paggamit

```js
const [setVal, getVal, unmount] = Select(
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
- Ibinabalik ang `[setVal, getVal, unmount]`：mga function para sa pagtatakda ng value, pagkuha ng value, at pag-unmount at paglilinis
