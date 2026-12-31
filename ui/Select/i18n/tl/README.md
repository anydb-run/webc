# Liquid glass dropdown selector

Isang custom na pure function na frosted glass floating dropdown control na sumusuporta sa dynamic na pag-update ng text ng mga opsyon sa runtime, pagpapalit gamit ang keyboard direction keys, at pagsara sa pamamagitan ng external click.

## Mga pangunahing punto sa pag-integrate

Gamitin ang `[value, label, meta?]` upang kumatawan sa isang item. Pagkatapos pumili ang user, i-trigger ang `onChange(value)`. Kapag tinawag ng programa ang `setVal(value)`, tahimik itong mag-a-update sa default; kung kailangan ng synchronous na notification, ipasa ang `setVal(value, true)`. Ang `init(opt_li, val?)` ay sabay-sabay na mag-a-update sa mga opsyon at sa napiling value; kung hindi ilalagay ang value, pananatilihin ang valid na napiling value, kung hindi naman, pipiliin ang unang item; kapag ina-unmount, tawagin ang `unmount()`.

## Halimbawa ng paggamit

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Mga parameter at return value

- `dom`：host node kung saan ikakabit
- `opt_li`: Listahan ng mga tuple ng opsyon `[[value, label, meta?], ...]`, kung saan ang `meta` ay de-emphasized na tulong na teksto sa kanan, tulad ng bilang ng kabanata, na gumagamit ng monospaced na numero
- `val`：default na napiling value
- Ang mga node ng opsyon ay may `data-val` (value), `.OptTxt` (teksto), at opsyonal na `.OptMeta` (tulong na teksto), para mapadali ang muling pag-hydrate ayon sa DOM pagkatapos i-clone
- `onChange(val)`：callback kapag nagbago ang napiling opsyon
- Ang `Select(dom, onChange?)` ay nagbabalik ng `{ init, setVal, getVal, unmount }`. Ang `getVal()` ay nagbabasa ng kasalukuyang value; hindi
