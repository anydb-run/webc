# Side ਸਾਈਡ ਡਰਾਅਰ ਪੈਨਲ

ਗਲਾਸ-ਮੋਰਫਿਜ਼ਮ ਸਲਿਡ-ਆਉਟ ਸਾਈਡ ਡਰਾਅਰ ਕੰਪੋਨੈਂਟ, ਜਿਸ ਵਿੱਚ ਅੰਦਰੂਨੀ ਤੌਰ 'ਤੇ `ui/Scroll` ਵਰਚੁਅਲ ਸਕ੍ਰੋਲਿੰਗ, ਮਾਸਕ ਰਾਹੀਂ ਬੰਦ ਕਰਨਾ, Esc ਸ਼ਾਰਟਕਟ ਅਤੇ ਮੋਬਾਈਲ 'ਤੇ ਸਵਾਈਪ ਗੈਸਚਰ ਰਾਹੀਂ ਬੰਦ ਕਰਨ ਦੀ ਸਹੂਲਤ ਦਿੱਤੀ ਗਈ ਹੈ।

## ਵਰਤੋਂ

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'ਡਰਾਅਰ ਦੀ ਸਮੱਗਰੀ'
  item.onclick = close
  body.append(item)
})

side.open()
```

## ਪੈਰਾਮੀਟਰ

- `dom`：ਡਰਾਅਰ ਨੋਡ ਨੂੰ ਮਾਊਂਟ ਕਰਨ ਵਾਲਾ ਪਿਤਾ ਕੰਟੇਨਰ
- `side`：ਸਲਿਡ-ਆਉਟ ਦਿਸ਼ਾ, ਚੁਣਨਯੋਗ ਮੁੱਲ `'left'`（ਡਿਫਾਲਟ）、`'right'`、`'top'`、`'bottom'`
- `render(body, close)`：ਸਮੱਗਰੀ ਰੈਂਡਰ ਕਰਨ ਲਈ ਕਾਲਬੈਕ, ਜੋ ਕਲੀਨਅੱਪ ਫੰਕਸ਼ਨ ਵਾਪਸ ਕਰ ਸਕਦਾ ਹੈ
- `onClose`：ਬੰਦ ਹੋਣ 'ਤੇ ਟ੍ਰਿਗਰ ਹੋਣ ਵਾਲਾ ਕਾਲਬੈਕ

`{ open, close, toggle, isOpen, body, sync, unmount }` ਵਾਪਸ ਕਰਦਾ ਹੈ।
