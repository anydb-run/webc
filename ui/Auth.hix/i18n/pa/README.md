# ਜਦੋਂ RPC ਲਈ ਲੌਗਇਨ ਲੋੜੀਂਦਾ ਹੋਵੇ ਤਾਂ ਲੌਗਇਨ ਡਾਇਲਾਗ ਆਪਣੇ ਆਪ ਖੁੱਲ੍ਹਦਾ ਹੈ

`webc add Auth.hix` ਚਲਾ ਕੇ [Auth](https://webc.site/zh/ui/Auth) ਅਤੇ RPC ਐਡਾਪਟਰ ਇੰਸਟਾਲ ਕਰੋ। ਜੇ ਪੂਰੀ ਸਾਈਟ ਵਿੱਚ [api ਦਾ init(url)](https://webc.site/zh/ui/api) ਪਹਿਲਾਂ ਹੀ ਕਾਲ ਹੋ ਚੁੱਕਿਆ ਹੈ, ਤਾਂ ਸਿਰਫ਼ ਖਾਤਾ ਪ੍ਰਬੰਧਨ ਨੂੰ ਇਨੀਸ਼ੀਅਲਾਈਜ਼ ਕਰੋ ਅਤੇ ਲੌਗਇਨ ਵਿਧੀ ਚੁਣੋ; ਪੌਪ-ਅੱਪ ਨੂੰ ਦੁਬਾਰਾ ਬੰਡਲ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ।

## ਵੱਖਰੇ ਤੌਰ 'ਤੇ ਜੋੜਨਾ

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## ਖਾਤਾ ਇੰਟਰਫੇਸ ਦਾ ਰਿਟਰਨ ਮੁੱਲ

ਐਡਾਪਟਰ ਸਿੱਧਾ [Auth ਦਾ ਖਾਤਾ ਇੰਟਰਫੇਸ](https://webc.site/zh/ui/Auth) ਵਰਤਦਾ ਹੈ। ਪੈਦਾ ਹੋਏ RPC ਨੂੰ ਜੋੜਦੇ ਸਮੇਂ, ਹੇਠਾਂ ਹਰ ਫੰਕਸ਼ਨ ਸਫਲ ਹੋਣ ਮਗਰੋਂ ਮਿਲਣ ਵਾਲੇ ਨਤੀਜੇ ਦਿੱਤੇ ਗਏ ਹਨ।

- `accountLi()` `[uid, name, state, method, account?, avatar?]` ਵਿੱਚੋਂ ਬਣਿਆ ਐਰੇ ਵਾਪਸ ਕਰਦਾ ਹੈ; ਖਾਲੀ ਸੂਚੀ ਲਈ `[]` ਵਾਪਸ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਤੀਜੇ-ਪੱਖ ਖਾਤਿਆਂ ਲਈ `method` ਪਲੇਟਫਾਰਮ ID ਹੁੰਦੀ ਹੈ, ਪਲੇਟਫਾਰਮ ਦਾ ਨਾਂ ਫਰੰਟਐਂਡ ਵੱਲੋਂ ਅਨੁਵਾਦ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਵਿਕਲਪਿਕ `avatar` ਐਵਾਟਾਰ ਦਾ ਪਤਾ ਹੈ।
- `loginEmail(email, password)` ਅਤੇ `switchAccount(uid)` `[uid, name]` ਵਾਪਸ ਕਰਦੇ ਹਨ। ਮੋਬਾਈਲ ਪਾਸਵਰਡ, SMS ਅਤੇ ਤੀਜੇ-ਪੱਖ ਲੌਗਇਨ ਵੀ ਇਹੀ ਫਾਰਮੈਟ ਵਰਤਦੇ ਹਨ।
- `signout(uid)`, `signoutAll()` ਅਤੇ `forget(uid)` `ACCEPTED` (1) ਵਾਪਸ ਕਰਦੇ ਹਨ। ਕਾਰਵਾਈ ਰੱਦ ਹੋਣ 'ਤੇ `REJECTED` (0) ਵਾਪਸ ਕੀਤਾ ਜਾਂਦਾ ਹੈ; ਲੌਗਇਨ ਸਮੇਂ ਖਾਤਾ ਰਜਿਸਟਰਡ ਨਾ ਹੋਣ 'ਤੇ `NOT_REGISTERED` (-1) ਵਾਪਸ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਅਨੁਰੋਧ ਵਿੱਚ ਅਸਧਾਰਨਤਾ ਆਉਣ 'ਤੇ ਟਰਾਐਰ ਸਿੱਧਾ ਥ੍ਰੋ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।

## ਲੌਗਇਨ ਪੌਪ-ਅੱਪ ਅਤੇ ਮੂਲ ਅਨੁਰੋਧ

- `authHix()` `authDialog` ਨੂੰ RPC ਨਾਲ ਬੰਡਲ ਕਰਦਾ ਹੈ। ਕਸਟਮ ਪੌਪ-ਅੱਪ ਵਰਤਦੇ ਸਮੇਂ `init(dialog)` ਕਾਲ ਕਰੋ; ਦੋਵੇਂ ਤਰੀਕੇ ਅਨਰਜਿਸਟਰ ਫੰਕਸ਼ਨ ਵਾਪਸ ਕਰਦੇ ਹਨ।
- `dialog()` `[result, close]` ਵਾਪਸ ਕਰਦਾ ਹੈ। ਲੌਗਇਨ ਸਫਲ ਹੋਣ 'ਤੇ `await result` ਤੋਂ `[uid, name]` ਮਿਲਦਾ ਹੈ, ਬੰਦ ਕਰਨ 'ਤੇ `false` ਮਿਲਦਾ ਹੈ। `close()` ਸਿਰਫ਼ ਇੰਟਰਫੇਸ ਬੰਦ ਕਰਦਾ ਹੈ; ਪਹਿਲਾਂ ਜਮ੍ਹਾਂ ਕੀਤੀ ਲੌਗਇਨ ਕਾਰਵਾਈ ਜਾਰੀ ਰਹਿੰਦੀ ਹੈ।
- `NeedSignin` ਮਿਲਣ ’ਤੇ, ਸਮਾਂਤਰਲ ਅਨੁਰੋਧ ਇੱਕੋ ਮੋਡਲ ਸਾਂਝਾ ਕਰਦੇ ਹਨ। ਹਰ ਅਨੁਰੋਧ ਆਪਣੀ ਮੂਲ ਸਥਿਤੀ ਨਾਲ ਅਸਫਲ ਰਹਿੰਦਾ ਹੈ, ਲਾਗਇਨ ਸਫਲ ਹੋਣ ਤੋਂ ਬਾਅਦ ਬਿਜ਼ਨਸ ਫੈਸਲਾ ਕਰਦੀ ਹੈ ਕਿ ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰਨੀ ਹੈ ਜਾਂ ਨਹੀਂ। ਖਾਤਾ ਪ੍ਰਬੰਧਨ ਸ਼ੁਰੂ ਨਹੀਂ ਕੀਤਾ ਗਿਆ ਹੋਵੇ ਤਾਂ ਮੋਡਲ ਨਹੀਂ ਦਿਖਾਇਆ ਜਾਂਦਾ।
- ਸਾਈਟ ਬਦਲਣ ’ਤੇ `offDialog()` ਕਾਲ ਕਰਕੇ ਮੋਡਲ ਬੰਦ ਕਰੋ ਅਤੇ ਬਾਈਂਡਿੰਗ ਰੱਦ ਕਰੋ, ਫਿਰ ਹੋਰ ਕੰਫਿਗੁਰੇਸ਼ਨਾਂ ਮੁਕਤ ਕਰਨ ਲਈ `offEmail()`, `offAccounts()` ਅਤੇ `offRpc()` ਕਾਲ ਕਰੋ।
