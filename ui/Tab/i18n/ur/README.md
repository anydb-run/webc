# ٹیب سوئچنگ کمپوننٹ（اختیاری پینلز اور مقامی مستقل ذخیرہ سازی کی حمایت کے ساتھ）

کراس پلیٹ فارم ٹیب بار کمپوننٹ، جو محض نیویگیشن ٹیب سوئچنگ اور مواد والے پینلز کے ساتھ ٹیب ویو دونوں کی حمایت کرتا ہے۔

## استعمال کی مثال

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

## پیرامیٹرز اور واپسی قدریں

- `dom`：میزبان نوڈ جس پر اسے منسلک کیا جائے
- `item_li`：ٹیب کنفیگریشن ایری `[[val, label, renderPanel?], ...]`، جہاں `label` اسٹرنگ یا فنکشن دونوں ہو سکتا ہے
- `active_val`：ڈیفالٹ منتخب آئٹم کی قدر
- `onChange(val)`：منتخب آئٹم تبدیل ہونے پر کال بیک
- `store_key`：اختیاری `localStorage` مستقل ذخیرہ سازی کی کلید کا نام
- واپس `[setVal, unmount]` کی جاتی ہے: فعال سوئچنگ فنکشن اور صفائی فنکشن
