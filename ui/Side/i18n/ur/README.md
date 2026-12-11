# Side سائیڈ دراز پینل

شیشے جیسا نظر آنے والا سلائیڈ آؤٹ سائیڈ دراز کمپوننٹ، جس میں `ui/Scroll` ورچوئل اسکرولنگ، ماسک کے ذریعے بند کرنے، Esc شارٹ کٹ اور موبائل پر سلائیڈ گیسچر کے ذریعے بند کرنے کی سہولتیں شامل ہیں۔

## استعمال

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'دراز کا مواد'
  item.onclick = close
  body.append(item)
})

side.open()
```

## پیرامیٹرز

- `dom`: دراز نوڈ کو ماؤنٹ کرنے والا پیرنٹ کنٹینر
- `side`: سلائیڈ آؤٹ کی سمت، اختیاری طور پر `'left'` (ڈیفالٹ)، `'right'`، `'top'`، `'bottom'`
- `render(body, close)`: مواد رینڈر کرنے کا کال بیک، جو کلیئرنس فنکشن لوٹا سکتا ہے
- `onClose`: بند ہونے پر ٹرگر ہونے والا کال بیک

`{ open, close, toggle, isOpen, body, sync, unmount }` لوٹاتا ہے۔
