# ایسا ان پٹ باکس جس میں پاس ورڈ دیکھا جا سکتا ہے

`webc add InputPassword` چلائیں۔ یہ کمپوننٹ [Input](https://webc.site/zh/ui/Input) کے فلوٹنگ لیبل اور نیٹو ان پٹ باکس کو دوبارہ استعمال کرتا ہے۔ دائیں جانب موجود آنکھ کے آئکن پر کلک کرکے پاس ورڈ دکھانے یا چھپانے کے درمیان سوئچ کریں؛ ان پٹ ویلیو اور کارسر کی جگہ محفوظ رہتی ہے۔

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('نیا پاس ورڈ', 'براہِ کرم نیا پاس ورڈ درج کریں')
```

- `InputPassword(dom, value?, cls?)` بطور ڈیفالٹ پاس ورڈ چھپاتا ہے اور ابتدائی ویلیو خالی ہوتی ہے۔ `cls`، `Sm`، `Err` جیسے [Input اسٹائلز](https://webc.site/zh/ui/Input) کو سپورٹ کرتا ہے۔
- لاگ اِن کے لیے بطور ڈیفالٹ `current-password` استعمال ہوتا ہے۔ رجسٹریشن یا پاس ورڈ ری سیٹ کرتے وقت `input.autocomplete` کو `new-password` پر سیٹ کریں۔
- `init(label, hint?)` ایک ہی بار میں لیبل اور فوکس ہدایت دونوں کو اپ ڈیٹ کرتا ہے؛ اگر ہدایت مختصر کی جائے تو پرانی ہدایت حذف ہو جاتی ہے۔ اسے `$i18n` کال بیک میں بلا یا جا سکتا ہے۔ دکھانے والے بٹن کا اسکرین ریڈر متن خود کمپوننٹ اپ ڈیٹ کرتا ہے۔
- `input.disabled = true` سیٹ کرنے پر دکھانے والا بٹن چھپ جاتا ہے۔ `unmount()` کال کرنے سے پاس ورڈ صاف ہو جاتا ہے، نیز نوڈ اور لسنرز بھی ہٹا دیے جاتے ہیں۔
