# ਟੈਬ ਸਵਿੱਚਿੰਗ ਕੰਪੋਨੈਂਟ（ਨਿਰਵਿਘਨ ਅੰਦਰਲੇ ਕੋਣਿਆਂ ਅਤੇ ਸਥਾਈ ਸਥਿਤੀ ਦਾ ਸਮਰਥਨ）

ਕਰਾਸ-ਪਲੇਟਫਾਰਮ ਟੈਬ ਬਾਰ ਕੰਪੋਨੈਂਟ, ਜੋ ਸਿਰਫ਼ ਨੈਵੀਗੇਸ਼ਨ ਸਵਿੱਚਿੰਗ, ਕਸਟਮ ਟੈਬ ਰੈਂਡਰਿੰਗ ਅਤੇ ਸਮੱਗਰੀ ਪੈਨਲ ਵਾਲੇ ਸੁਚਾਰੂ ਘੁੰਮੇ ਹੋਏ ਕੋਨ ਵਾਲੇ ਟੈਬ ਵਿਊ ਨੂੰ ਸਮਰਥਿਤ ਕਰਦਾ ਹੈ।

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
- `item_li`: ਟੈਬ ਸੈੱਟਿੰਗਜ਼ ਐਰੇ `[[val, label, renderPanel?, labelRender?], ...]`, `label` ਹਮੇਸ਼ਾ ਸਟ੍ਰਿੰਗ ਹੁੰਦਾ ਹੈ, `labelRender(btn)` ਬਟਨ ਦੇ ਅੰਦਰ ਕਸਟਮ ਸਮੱਗਰੀ ਲਾਗ ਕਰਨ ਲਈ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ
- `active_val` : ਡੀਫ਼ਾਲਟ ਚੁਣੀ ਆਈਟਮ ਦਾ ਮੁੱਲ
- `onChange(val)` : ਚੁਣੀ ਆਈਟਮ ਬਦਲਾਅ ਕੋਲਬੈਕ
- `store_key` : ਵਿਕਲਪਿਕ `localStorage` ਪਰਸਥਿਤਿ ਕੀ ਨਾਮ
- ਇਹ `[setVal, setLabels, unmount]` ਵਾਪਸ ਕਰਦਾ ਹੈ: ਸਰਗਰਮ ਸਵਿੱਚ ਫੰਕਸ਼ਨ, ਪਲੇਸ਼ਮੈਂਟ ਅਨੁਸਾਰ ਟੈਬ ਟੈਕਸਟ ਅਪਡੇਟ ਕਰਨ ਵਾਲਾ ਫੰਕਸ਼ਨ `setLabels([label, ...])` ਅਤੇ ਕਲੀਨਅੱਪ ਫੰਕਸ਼ਨ
