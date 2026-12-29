# موبائل اور ایس ایم ایس لاگ اِن پلگ اِن

[Auth](../Auth/) کے لیے ایک الگ موبائل چینل پلگ اِن، جو حسبِ ضرورت ایس ایم ایس لاگ اِن، موبائل پاس ورڈ لاگ اِن، تصدیقی کوڈ بھیجنا، پاس ورڈ ری سیٹ اور رجسٹریشن کیل بیک کو شامل کرتا ہے۔

## استعمال

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- پیرامیٹرز مقام کے مطابق دیے جاتے ہیں: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`۔
- جب موبائل پاس ورڈ لاگ اِن اور ایس ایم ایس لاگ اِن دونوں فعال ہوں تو اوپری ٹیب حسبِ ضرورت متحرک طور پر [DropChoice](../DropChoice/) لوڈ کرکے ذیلی طریقوں کے درمیان تبدیلی کی سہولت فراہم کرتا ہے۔
- صرف ان میں سے ایک طریقہ فعال ہونے کی صورت میں `DropChoice` لوڈ نہیں کیا جاتا۔
- [InputPhone](../InputPhone/) صرف موبائل فارم کھولنے پر متحرک `import` کے ذریعے حسبِ ضرورت لوڈ کیا جاتا ہے۔
