# کی بورڈ ان پٹ حالت کی جانچ اور رسائی کی فعال سازی

قابلِ ترمیم ان پٹ عناصر کی شناخت اور Enter / Space کی بورڈ ایکٹیویشن بائنڈنگ فراہم کرتا ہے، جسے حسبِ ضرورت بٹنوں اور عالمی شارٹ کٹس کے لیے استعمال کیا جا سکتا ہے۔

## استعمال کی مثال

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## ایکسپورٹ انٹرفیس

- `isEditable(el)`: یہ جانچتا ہے کہ آیا نوڈ `INPUT`، `TEXTAREA`، `SELECT` یا قابلِ ترمیم علاقہ ہے
- `onKeyTap(el, fn)`: غیر ناتیو بٹن نوڈز کے لیے `Enter` اور `Space` کلید ٹرگر بائنڈ کرتا ہے اور ان بائنڈ فنکشن واپس کرتا ہے
