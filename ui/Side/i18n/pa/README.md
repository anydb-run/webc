# Side ਸਾਈਡ ਡਰਾਅਰ ਪੈਨਲ

ਗਲਾਸ-ਮੋਰਫਿਜ਼ਮ ਸਲਿਡ-ਆਉਟ ਸਾਈਡ ਡਰਾਅਰ ਕੰਪੋਨੈਂਟ, ਜਿਸ ਵਿੱਚ ਅੰਦਰੂਨੀ ਤੌਰ 'ਤੇ `ui/Scroll` ਵਰਚੁਅਲ ਸਕ੍ਰੋਲਿੰਗ, ਮਾਸਕ ਰਾਹੀਂ ਬੰਦ ਕਰਨਾ, Esc ਸ਼ਾਰਟਕਟ ਅਤੇ ਮੋਬਾਈਲ 'ਤੇ ਸਵਾਈਪ ਗੈਸਚਰ ਰਾਹੀਂ ਬੰਦ ਕਰਨ ਦੀ ਸਹੂਲਤ ਦਿੱਤੀ ਗਈ ਹੈ।

## ਐਕਸੈੱਸ ਦੇ ਮੁੱਖ ਬਿੰਦੂ

ਹੋਸਟ ਅਤੇ `render(body, close)` ਪਾਸ ਕਰਕੇ ਡਰਾਅਰ ਬਣਾਓ, ਫਿਰ `open()` ਕਾਲ ਕਰਕੇ ਇਸਨੂੰ ਦਿਖਾਓ। `close()` ਡਰਾਅਰ ਨੂੰ ਲੁਕਾਉਂਦਾ ਹੈ ਅਤੇ ਸਮੱਗਰੀ ਕਾਇਮ ਰੱਖਦਾ ਹੈ, ਵਿਕਲਪਿਕ `onClose()` ਵੀ ਚੱਲ ਜਾਂਦਾ ਹੈ। ਸਥਾਈ ਤੌਰ ’ਤੇ ਹਟਾਉਣ ਲਈ `unmount()` ਕਾਲ ਕਰੋ, ਸਮੱਗਰੀ ਰੈਂਡਰਿੰਗ ਫੰਕਸ਼ਨ ਵੱਲੋਂ ਵਾਪਸ ਕੀਤਾ ਸਫ਼ਾਈ ਲੌਜਿਕ ਵੀ ਨਿਭਾਇਆ ਜਾਂਦਾ ਹੈ।

## ਵਰਤੋਂ

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'ਡਰਾਅਰ ਦੀ ਸਮੱਗਰੀ'
  item.onclick = close
  body.append(item)
})

side.open()
```

## ਪੈਰਾਮੀਟਰ

- `dom`：ਡਰਾਅਰ ਨੋਡ ਨੂੰ ਮਾਊਂਟ ਕਰਨ ਵਾਲਾ ਪਿਤਾ ਕੰਟੇਨਰ
- `render(body, close)`：ਸਮੱਗਰੀ ਰੈਂਡਰ ਕਰਨ ਲਈ ਕਾਲਬੈਕ, ਜੋ ਕਲੀਨਅੱਪ ਫੰਕਸ਼ਨ ਵਾਪਸ ਕਰ ਸਕਦਾ ਹੈ
- `side`：ਸਲਿਡ-ਆਉਟ ਦਿਸ਼ਾ, ਚੁਣਨਯੋਗ ਮੁੱਲ `'left'`（ਡਿਫਾਲਟ）、`'right'`、`'top'`、`'bottom'`
- `onClose`：ਬੰਦ ਹੋਣ 'ਤੇ ਟ੍ਰਿਗਰ ਹੋਣ ਵਾਲਾ ਕਾਲਬੈਕ

`{ open, close, toggle, isOpen, body, sync, unmount }` ਵਾਪਸ ਕਰਦਾ ਹੈ।
