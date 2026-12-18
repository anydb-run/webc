# ٹیب سوییچنگ کمپوننٹ (بلا رگڑ مقعر کونوں اور مستقل حالت کی حمایت کے ساتھ)

کراس-پلیٹ فارم ٹیب بار کمپوننٹ، جو خالص نیویگیشن سوئچنگ، کسٹم ٹیب رینڈرنگ اور مواد والے پینلز کے ساتھ ہموار گڑھے دار کونوں والے ٹیب ویو کی سپورٹ کرتا ہے۔

## استعمال کی مثال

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

## پیرامیٹرز اور واپسی قدریں

- `dom`：میزبان نوڈ جس پر اسے منسلک کیا جائے
- `item_li`: ٹیب کنفیگریشن ایری `[[val, label, renderPanel?, labelRender?], ...]`، جہاں `label` لازماً اسٹرنگ ہے، اور `labelRender(btn)` بٹن کے اندر کسٹم مواد لگانے کے لیے استعمال ہوتا ہے
- `active_val`：ڈیفالٹ منتخب آئٹم کی قدر
- `onChange(val)`：منتخب آئٹم تبدیل ہونے پر کال بیک
- `store_key`：اختیاری `localStorage` مستقل ذخیرہ سازی کی کلید کا نام
- واپس کرتا ہے `[setVal, setLabels, unmount]`: فعال سوئچ فنکشن، پوزیشن کے مطابق لیبل ٹیکسٹ اپڈیٹ کرنے والا فنکشن `setLabels([label, ...])`، اور کلیئرنس فنکشن
