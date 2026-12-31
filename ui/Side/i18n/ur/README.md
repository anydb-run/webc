# Side سائیڈ دراز پینل

شیشے جیسا نظر آنے والا سلائیڈ آؤٹ سائیڈ دراز کمپوننٹ، جس میں `ui/Scroll` ورچوئل اسکرولنگ، ماسک کے ذریعے بند کرنے، Esc شارٹ کٹ اور موبائل پر سلائیڈ گیسچر کے ذریعے بند کرنے کی سہولتیں شامل ہیں۔

## تکمیل کے اہم نکات

ہوسٹ اور `render(body, close)` پاس کرکے ڈراور بنائیں، پھر `open()` کال کرکے اسے دکھائیں۔ `close()` ڈراور کو چھپا دیتا ہے مگر مواد برقرار رکھتا ہے، اور اختیاری `onClose()` بھی اسی وقت اجرا ہوتا ہے۔ مستقل ہٹانے کے لیے `unmount()` کال کریں؛ یہ مواد کی رینڈرنگ فنکشن سے واپس آنے والے صفائی کے لاجک کو بھی ساتھ اجرا کرتا ہے۔

## استعمال

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'دراز کا مواد'
  item.onclick = close
  body.append(item)
})

side.open()
```

## پیرامیٹرز

- `dom`: دراز نوڈ کو ماؤنٹ کرنے والا پیرنٹ کنٹینر
- `render(body, close)`: مواد رینڈر کرنے کا کال بیک، جو کلیئرنس فنکشن لوٹا سکتا ہے
- `side`: سلائیڈ آؤٹ کی سمت، اختیاری طور پر `'left'` (ڈیفالٹ)، `'right'`، `'top'`، `'bottom'`
- `onClose`: بند ہونے پر ٹرگر ہونے والا کال بیک

`{ open, close, toggle, isOpen, body, sync, unmount }` لوٹاتا ہے۔
