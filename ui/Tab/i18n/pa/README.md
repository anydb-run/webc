# ਟੈਬ ਸਵਿੱਚਿੰਗ ਕੰਪੋਨੈਂਟ (ਵਿਕਲਪਿਕ ਪੈਨਲ ਅਤੇ ਸਥਾਨਕ ਪਰਸਥਿਤਿ ਦਾ ਸਮਰਥਨ)

ਕਰਾਸ-ਪਲੇਟਫਾਰਮ ਟੈਬ ਬਾਰ ਕੰਪੋਨੈਂਟ, ਜੋ ਸਿਰਫ਼ ਨੈਵੀਗੇਸ਼ਨ ਟੈਬ ਸਵਿੱਚਿੰਗ ਅਤੇ ਕੰਟੈਂਟ ਪੈਨਲ ਵਾਲੇ ਟੈਬ ਦ੍ਰਿਸ਼ਾਂ ਨੂੰ ਸਮਰਥਨ ਕਰਦਾ ਹੈ।

## ਵਰਤੋਂ ਦਾ ਉਦਾਹਰਨ

```js
import Tab from './Tab/_.js'
import { $txt } from '@webc.site/web'

const [setVal, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## ਪੈਰਾਮੀਟਰ ਅਤੇ ਮੁੱਦੇ ਮੁੱਲ

- `dom` : ਹੋਸਟ ਨੋਡ ਮੰਟ ਕਰਨਾ
- `item_li` : ਟੈਬ ਕਨਫ਼ੀਗੁਰੇਸ਼ਨ ਐਰੇ `[[val, label, renderPanel?], ...]`, ਜਿੱਥੇ `label` ਸਟ੍ਰਿੰਗ ਜਾਂ ਫੰਕਸ਼ਨ ਦੋਵਾਂ ਦਾ ਸਮਰਥਨ ਕਰਦਾ ਹੈ
- `active_val` : ਡੀਫ਼ਾਲਟ ਚੁਣੀ ਆਈਟਮ ਦਾ ਮੁੱਲ
- `onChange(val)` : ਚੁਣੀ ਆਈਟਮ ਬਦਲਾਅ ਕੋਲਬੈਕ
- `store_key` : ਵਿਕਲਪਿਕ `localStorage` ਪਰਸਥਿਤਿ ਕੀ ਨਾਮ
- ਮੁੱਦਾ ਮੁੱਲ `[setVal, unmount]` : ਸੁਚੱਜੀ ਸਵਿੱਚ ਫੰਕਸ਼ਨ ਅਤੇ ਕਲੀਨਅਪ ਫੰਕਸ਼ਨ
