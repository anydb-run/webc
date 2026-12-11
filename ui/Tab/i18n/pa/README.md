# ਟੈਬ ਸਵਿੱਚਿੰਗ ਕੰਪੋਨੈਂਟ（ਨਿਰਵਿਘਨ ਅੰਦਰਲੇ ਕੋਣਿਆਂ ਅਤੇ ਸਥਾਈ ਸਥਿਤੀ ਦਾ ਸਮਰਥਨ）

ਕਰਾਸ-ਪਲੇਟਫਾਰਮ ਟੈਬ ਬਾਰ ਕੰਪੋਨੈਂਟ, ਜੋ ਸਿਰਫ਼ ਨੈਵੀਗੇਸ਼ਨ ਸਵਿੱਚਿੰਗ, ਫੰਕਸ਼ਨਲ ਡਾਇਨਾਮਿਕ ਟੈਬ ਅਤੇ ਸਮੱਗਰੀ ਪੈਨਲ ਵਾਲੇ ਨਿਰਵਿਘਨ ਅੰਦਰਲੇ ਕੋਣ ਦੇ ਟੈਬ ਵਿਊ ਦਾ ਸਮਰਥਨ ਕਰਦਾ ਹੈ।

## ਵਰਤੋਂ ਦਾ ਉਦਾਹਰਨ

```js
const [setVal, setLabels, unmount] = Tab(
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
- ਵਾਪਸ ਕਰਦਾ ਹੈ `[setVal, setLabels, unmount]`: ਸਰਗਰਮੀ ਨਾਲ ਸਵਿੱਚ ਕਰਨ ਵਾਲਾ ਫੰਕਸ਼ਨ, ਲੇਬਲ ਟੈਕਸਟ ਨੂੰ ਉਸੇ ਥਾਂ ਅੱਪਡੇਟ ਕਰਨ ਵਾਲਾ ਫੰਕਸ਼ਨ ਅਤੇ ਸਫ਼ਾਈ ਫੰਕਸ਼ਨ
