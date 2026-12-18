# جب RPC کے لیے لاگ اِن ضروری ہو تو لاگ اِن ڈائیلاگ خودکار کھل جائے گا

`webc add Auth.hix` چلا کر [Auth](https://webc.site/zh/ui/Auth) اور RPC ایڈاپٹر انسٹال کریں۔ جب پوری سائٹ پر [api کا init(url)](https://webc.site/zh/ui/api) پہلے سے بلا چکا ہو، تو صرف اکاؤنٹ مینجمنٹ انیشلائز کریں اور لاگ اِن کا طریقہ منتخب کریں؛ پاپ اَپ کو بار بار بائنڈ کرنے کی ضرورت نہیں۔

## الگ سے انٹیگریٹ

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## اکاؤنٹ API کا ریٹرن ویلیو

ایڈاپٹر براہِ راست [Auth کے اکاؤنٹ API](https://webc.site/zh/ui/Auth) استعمال کرتا ہے۔ جنریٹ شدہ RPC کو انٹیگریٹ کرتے وقت، ہر فنکشن کی کامیابی کے بعد نتائج مندرجہ ذیل ہیں۔

- `accountLi()` ایک ایری واپس کرتا ہے جس میں `[uid, name, state, method, account?, avatar?]` شامل ہوتے ہیں؛ خالی لسٹ کی صورت میں `[]` واپس کیا جاتا ہے۔ تھرڈ پارٹی اکاؤنٹس کے لیے `method` پلیٹ فارم ID ہوتا ہے، جبکہ پلیٹ فارم کا نام فرنٹ اینڈ ترجمہ کرتا ہے۔ اختیاری `avatar` ایوارٹ کی URL ہے۔
- `loginEmail(email, password)` اور `switchAccount(uid)` دونوں `[uid, name]` واپس کرتے ہیں۔ موبائل پاس ورڈ، SMS اور تھرڈ پارٹی لاگ اِن بھی یہی فارمیٹ استعمال کرتے ہیں۔
- `signout(uid)`، `signoutAll()` اور `forget(uid)` `ACCEPTED` (1) واپس کرتے ہیں۔ آپریشن مسترد ہونے پر `REJECTED` (0)، جبکہ لاگ اِن کے وقت اکاؤنٹ رجسٹرڈ نہ ہونے پر `NOT_REGISTERED` (-1) واپس کیا جاتا ہے۔ درخواست میں استثنا ہو تو براہِ راست ٹھوکری دی جاتی ہے۔

## لاگ اِن پاپ اَپ اور اصل درخواست

- `authHix()`، `authDialog` کو RPC سے بائنڈ کرتا ہے۔ حسبِ ضرورت پاپ اَپ بناتے وقت `init(dialog)` بلائیں؛ دونوں طریقے سیل فنکشن واپس کرتے ہیں۔
- `dialog()`، `[result, close]` واپس کرتا ہے۔ لاگ اِن کامیاب ہونے پر `await result` سے `[uid, name]` ملتا ہے، بند ہونے پر `false` ملتا ہے۔ `close()` صرف انٹرفیس بند کرتا ہے؛ پہلے جمع شدہ لاگ اِن کا عمل جاری رہتا ہے۔
- `NeedSignin` موصول ہونے پر، متوازی درخواستیں ایک ہی پاپ اَپ شیئر کرتی ہیں۔ ہر درخواست اپنی اصل حالت میں ناکام رہتی ہے؛ لاگ اِن کامیاب ہونے کے بعد بزنس لاجک طے کرتی ہے کہ ری ٹرائی ہوگی یا نہیں۔ اکاؤنٹ مینجمنٹ انیشلائز نہ ہونے پر کوئی پاپ اَپ نہیں دکھایا جاتا۔
- سائٹ تبدیل کرتے وقت `offDialog()` بلا کر پاپ اَپ بند کریں اور بائنڈنگ ختم کریں، پھر `offEmail()`، `offAccounts()` اور `offRpc()` بلا کر دیگر کنفیگریشنز ریلیز کریں۔
