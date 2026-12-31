# ਮੋਬਾਈਲ ਅਤੇ SMS ਲੌਗਇਨ ਪਲੱਗਇਨ

[Auth](../Auth/) ਲਈ ਇੱਕ ਸੁਤੰਤਰ ਮੋਬਾਈਲ ਚੈਨਲ ਪਲੱਗਇਨ, ਜੋ ਲੋੜ ਅਨੁਸਾਰ SMS ਲੌਗਇਨ, ਮੋਬਾਈਲ ਪਾਸਵਰਡ ਲੌਗਇਨ, ਵੈਰੀਫਿਕੇਸ਼ਨ ਕੋਡ ਭੇਜਣਾ, ਪਾਸਵਰਡ ਰੀਸੈੱਟ ਕਰਨਾ ਅਤੇ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਕਾਲਬੈਕ ਨੂੰ ਇੰਜੈਕਟ ਕਰਦਾ ਹੈ।

## ਵਰਤੋਂ

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- ਪੈਰਾਮੀਟਰ ਸਥਾਨ ਅਨੁਸਾਰ ਪਾਸ ਕੀਤੇ ਜਾਂਦੇ ਹਨ: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`।
- ਜਦੋਂ ਮੋਬਾਈਲ ਪਾਸਵਰਡ ਲੌਗਇਨ ਅਤੇ SMS ਲੌਗਇਨ ਦੋਵੇਂ ਇੱਕੋ ਸਮੇਂ ਚਾਲੂ ਕੀਤੇ ਜਾਂਦੇ ਹਨ, ਤਾਂ ਉੱਪਰਲਾ ਟੈਬ ਲੋੜ ਅਨੁਸਾਰ ਡਾਇਨਾਮਿਕ ਤੌਰ 'ਤੇ [DropChoice](../DropChoice/) ਲੋਡ ਕਰਕੇ ਉਪ-ਵਿਧੀਆਂ ਵਿਚਕਾਰ ਸਵਿੱਚ ਕਰਨ ਦੀ ਸਹੂਲਤ ਦਿੰਦਾ ਹੈ।
- ਜੇ ਕੇਵਲ ਇੱਕ ਹੀ ਵਿਧੀ ਚਾਲੂ ਕੀਤੀ ਜਾਂਦੀ ਹੈ, ਤਾਂ `DropChoice` ਲੋਡ ਨਹੀਂ ਕੀਤਾ ਜਾਂਦਾ।
- [InputPhone](../InputPhone/) ਨੂੰ ਕੇਵਲ ਮੋਬਾਈਲ ਫਾਰਮ ਖੋਲ੍ਹਣ 'ਤੇ ਹੀ ਡਾਇਨਾਮਿਕ `import` ਰਾਹੀਂ ਲੋੜ ਅਨੁਸਾਰ ਲੋਡ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।
