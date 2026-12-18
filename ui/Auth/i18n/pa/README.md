# ਲਾਗਇਨ, ਰਜਿਸਟਰੇਸ਼ਨ ਅਤੇ ਬਹੁ-ਐਕਾਊਂਟ ਸਵਿੱਚਿੰਗ

`webc add Auth` ਚਲਾਓ, ਜੇ ਬੁਲਟ-ਇਨ ਸੈੱਟਿੰਗਜ਼ ਪੇਜ ਚਾਹੀਦਾ ਹੋਵੇ ਤਾਂ `webc add UserConf` ਵੀ ਚਲਾਓ। ਪਹਿਲਾਂ ਐਕਾਊਂਟ ਪ੍ਰਬੰਧਨ ਇੰਟਰਫੇਸ ਜੋੜੋ, ਫਿਰ ਚੁਣੋ ਕਿ ਕਿਹੜੇ ਲਾਗਇਨ ਵਿਧੀਆਂ ਖੋਲ੍ਹਣੀਆਂ ਹਨ। ਈਮੇਲ, ਫ਼ੋਨ ਪਾਸਵਰਡ, SMS ਅਤੇ ਥਰਡ-ਪਾਰਟੀ ਅਓਥਰਾਈਜ਼ੇਸ਼ਨ – ਸਾਰੀਆਂ ਨੂੰ ਆਡੀ ਯੋਗ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।

ਐਕਾਊਂਟ ਸਥਿਤੀ ਨੂੰ ਆਡੀ ਸਬਸਕ੍ਰਾਈਬ ਕੀਤਾ ਜਾ ਸਕਦੀ ਹੈ। ਲਾਗਇਨ ਡਾਇਲਾਗ ਖੋਲ੍ਹਣ ਜਾਂ ਇਮਬੈਡਡ ਵਿਊ ਮਾਊਂਟ ਕਰਨ 'ਤੇ ਹੀ ਫਾਰਮ ਅਤੇ ਐਕਾਊਂਟ ਲਿਸਟ ਲੋਡ ਹੁੰਦੀ ਹੈ; ਉਡੀਕ ਦੇ ਦੌਰਾਨ `Load` ਦਿਖਾਇਆ ਜਾਂਦਾ ਹੈ। ਪੌਪਅੱਪ ਬੰਦ ਕਰਨ ਤੋਂ ਬਾਅਦ, ਦੇਰ ਹੋਈ ਮਾਡਿਊਲਾਂ ਮਾਊਂਟ ਨਹੀਂ ਹੁੰਦੀਆਂ।

## ਐਕਾਊਂਟ ਪ੍ਰਬੰਧਨ ਦੀ ਸ਼ੁਰੂਆਤ

`init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` ਦੇ ਪਹਿਲੇ ਪੰਜ ਪੈਰਾਮੀਟਰ ਐਪ ਵੱਲੋਂ ਦਿੱਤੇ ਗਏ ਫੰਕਸ਼ਨ ਹਨ। ਉਦਾਹਰਣ ਵਿੱਚ `initSettings` [UserConf](https://webc.site/zh/ui/UserConf) ਦਾ `init` ਹੈ। ਛੇਵਾਂ ਪੈਰਾਮੀਟਰ ਸੈੱਟਿੰਗਜ਼ ਪੇਜ ਮਾਊਂਟ ਫੰਕਸ਼ਨ ਹੈ, ਛੱਡਣ 'ਤੇ ਸੈੱਟਿੰਗਜ਼ ਐਂਟਰੀ ਲੁਕਾਈ ਜਾਂਦੀ ਹੈ। ਸਤਵਾਂ ਪੈਰਾਮੀਟਰ ਯੂਜ਼ਰ ਅਗਰੀਮੈਂਟ ਮਾਰਕਡਾਊਨ ਯੂਰਲ ਹੈ। ਸਿਰਫ਼ ਅਗਰੀਮੈਂਟ ਚਾਹੀਦਾ ਹੋਵੇ ਤਾਂ ਛੇਵੇਂ ਥਾਂ `undefined` ਪਾਓ।

```js
const settings = initSettings(loadProfile).push(nameField(rename)),
  offAccounts = init(
    accountLi,
    switchAccount,
    signout,
    signoutAll,
    forget,
    settings,
    '/legal/$LANG/terms.md'
  ),
  offEmail = setEmail(loginEmail),
  offWatch = onAuth(renderUser, showError),
  user = await authOpen()

if (user) {
  const [, name] = user
  showName(name)
}
```

## ਐਕਾਊਂਟ ਸੈੱਟਿੰਗਜ਼

ਮੌਜੂਦਾ ਐਕਾਊਂਟ ਅਤੇ ਹੋਰ ਲਾਗਇਨ ਹੋਏ ਐਕਾਊਂਟਾਂ ਦੇ ਆਪਰੇਸ਼ਨ ਮੀਨੂ ਦੋਵੇਂ ਵਿੱਚ "ਸੈੱਟਿੰਗਜ਼" ਦਿਖਾਈ ਜਾ ਸਕਦੀ ਹੈ। ਕਲਿੱਕ ਕਰਨ 'ਤੇ ਉਸੇ ਪੌਪਅੱਪ ਵਿੱਚ ਚੁਣੇ ਗਏ ਐਕਾਊਂਟ ਦੀ ਪ੍ਰੋਫਾਈਲ ਖੁੱਲ੍ਹਦੀ ਹੈ, ਮੌਜੂਦਾ ਲਾਗਇਨ ਪਛਾਣ ਬਰਕਰਾਰ ਰਹਿੰਦੀ ਹੈ। ਉੱਪਰ-ਖੱਬੇ ਕੋਲ ਵਾਪਸ ਲਿਸਟ 'ਤੇ ਜਾਣਾ, ਹੇਠਾਂ ਦੇ ਬੰਦ ਬਟਨ ਨਾਲ ਪੌਪਅੱਪ ਖਤਮ। ਲਾਗਆਊਟ ਹੋਏ ਐਕਾਊਂਟਾਂ ਲਈ ਸੈੱਟਿੰਗਜ਼ ਐਂਟਰੀ ਨਹੀਂ ਹੁੰਦੀ।

`settings(dom, uid, refresh, onBack)` ਯੂਜ਼ਰ ID ਅਨੁਸਾਰ ਮਾਊਂਟ ਕਰਦਾ ਹੈ ਅਤੇ ਅਨ-ਮਾਊਂਟ ਫੰਕਸ਼ਨ ਵਾਪਸ ਕਰਦਾ ਹੈ। ਕਸਟਮ ਸੈੱਟਿੰਗਜ਼ ਪੇਜ `onBack()` ਕਾਲ ਕਰਕੇ ਐਕਾਊਂਟ ਲਿਸਟ 'ਤੇ ਵਾਪਸ ਜਾਂਦਾ ਹੈ। ਪ੍ਰੋਫਾਈਲ ਸੇਵ ਹੋਣ ਤੋਂ ਬਾਅਦ `refresh()` ਕਾਲ ਕਰਕੇ ਐਕਾਊਂਟ ਲਿਸਟ ਅੱਪਡੇਟ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। [UserConf](https://webc.site/zh/ui/UserConf) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਆਵੇ-ਤਰ੍ਹਾ ਆਵੇ ਨਿਕਾਸ ਵਿੱਚ ਐਵੇਟਾਰ, ਯੂਜ਼ਰ ਨਾਮ, ਕਈ ਈਮੇਲ, ਕਈ ਫ਼ੋਨ ਨੰਬਰ, ਪਾਸਵਰਡ ਅਤੇ ਕਸਟਮ ਫੀਲਡ ਜੋੜੇ ਜਾ ਸਕਦੇ ਹਨ। ਡੈਮੋ ਵਿੱਚ ਵੈਰੀਫੀਕੇਸ਼ਨ ਕੋਡ `123456` ਹੈ, ਪੁਰਾਣਾ ਪਾਸਵਰਡ `demo` ਹੈ। ਬਦਲਾਅ ਸਿਰਫ਼ ਮੌਜੂਦਾ ਪੇਜ 'ਤੇ ਹੀ ਰਹਿੰਦਾ ਹੈ।

## ਲਾਗਇਨ ਕਾਮਯਾਬ ਹੋਣ 'ਤੇ ਕੀ ਵਾਪਸ ਆਉਂਦਾ ਹੈ

ਈਮੇਲ ਪਾਸਵਰਡ, ਫ਼ੋਨ ਪਾਸਵਰਡ, SMS ਵੈਰੀਫੀਕੇਸ਼ਨ ਕੋਡ ਅਤੇ ਥਰਡ-ਪਾਰਟੀ ਲਾਗਇਨ – ਕਾਮਯਾਬੀ 'ਤੇ ਸਾਰੇ `[uid, name]` ਵਾਪਸ ਕਰਦੇ ਹਨ। ਰਜਿਸਟਰੇਸ਼ਨ ਤੇ ਲਾਗਇਨ, ਐਕਾਊਂਟ ਸਵਿੱਚ ਵੀ ਇਹੀ ਦੋ ਮੁੱਲ ਵਾਪਸ ਕਰਦੇ ਹਨ। `uid` ਸਰਵਰ-ਆਸਾਈਨਡ ਪੋਜ਼ਿਟਿਵ ਇੰਟੀਜ਼ਰ ਯੂਜ਼ਰ ID ਹੈ, `name` ਨਿਕਨਾਮ ਸਟ੍ਰਿੰਗ ਹੈ। ਐਂਟਰਫੇਸ ਵਿੱਚ ਨਿਕਨਾਮ ਦਿਖਾਇਆ ਜਾਂਦਾ ਹੈ, ਐਕਾਊਂਟ ਆਪਰੇਸ਼ਨ ਹਮੇਸ਼ਾ `uid` ਹੀ ਵਰਤਦੇ ਹਨ।

- `loginEmail(email, password)` ਕਾਮਯਾਬ ਹੋਣ 'ਤੇ `[1, 'Mira']` ਵਾਪਸ ਕਰਦਾ ਹੈ।
- `loginPhone(phone, password)` ਅਤੇ `loginSms(phone, code)` ਇਹੀ ਐਕਾਊਂਟ 'ਤੇ ਲਾਗਇਨ ਕਰਨ 'ਤੇ, ਦੋਵੇਂ `[4, 'Noah']` ਵਾਪਸ ਕਰਦੇ ਹਨ।
- `authorize(type_id, uid)` ਵੀਚਾਟ ਅਓਥਰਾਈਜ਼ੇਸ਼ਨ ਕਾਮਯਾਬ ਹੋਣ 'ਤੇ, ਉਦਾਹਰਣ ਵਜੋਂ `[1042, 'ਲਿਨ ਸਿਆ']` ਵਾਪਸ ਕਰਦਾ ਹੈ।

ਉੱਪਰ ਦਿੱਤਾ ਡੈਮੋ ਡੇਟਾ ਹੈ। ਸਾਰੇ ਬੈਕ-ਐਂਡ ਕਾਲਬੈਕ ਸਿੱਧਾ ਨਤੀਜਾ ਵਾਪਸ ਕਰ ਸਕਦੇ ਹਨ, ਜਾਂ ਉਸ ਨਤੀਜੇ 'ਤੇ ਪਹੁੰਚਦਾ ਹੋਇਆ Promise ਵਾਪਸ ਕਰ ਸਕਦੇ ਹਨ। ਲਾਗਇਨ ਕਾਮਯਾਬ ਹੋਣ 'ਤੇ, ਸਰਵਰ ਵੱਲੋਂ ਸੈਸ਼ਨ ਸਥਾਪਿਤ ਹੋ ਚੁੱਕਿਆ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ; ਅਗਲੀ `accountLi()` ਪੁੱਛਗਿੱਛ ਵਿੱਚ ਇਹੀ `uid` ਅਤੇ `name` ਪਾਏ ਜਾਣਗੇ, ਅਤੇ ਉਸੇ ਪੜਤੀ ਦੀ ਸਥਿਤੀ `CURRENT` ਹੋਵੇਗੀ।

## ਐਕਾਊਂਟ ਲਿਸਟ ਕੀ ਵਾਪਸ ਦਿੰਦੀ ਹੈ

`accountLi()` ਖਾਤੇ ਦੀਆਂ ਪੱਟੀਆਂ ਦਾ ਅਰਧ ਫਿਰਦਾ ਹੈ, ਹਰ ਪੱਟੀ ਦਾ ਫਾਰਮੈਟ `[uid, name, state, method, account?, avatar?]` ਹੈ। ਕੋਈ ਰਿਕਾਰਡ ਨਾ ਹੋਣ 'ਤੇ `[]` ਫਿਰਦਾ ਹੈ। ਖੋਜ ਅਸਫਲ ਹੋਣ 'ਤੇ ਗਲਤੀ ਫਿੰਕ, ਇੰਟਰਫੇਸ ਰੀਟਰਾਈ ਦੇਣਾ ਹੈ।

```js
const rows = [
  [1042, 'ਲਿਨ ਸ਼ਿਆ', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` ਅਤੇ `name` ਲਾਗਇਨ ਨਤੀਜੇ ਨਾਲ ਇਕੋ ਜਿਹੇ ਹਨ। ਹਰ ਯੂਜ਼ਰ ਲਈ ਇੱਕ ਪੱਟੀ। ਇਕੋ ਜਿਹੇ ਫ਼ੋਨ ਨੰਬਰ 'ਤੇ ਪਾਸਵਰਡ ਤੋਂ SMS ਲਾਗਇਨ ਬਦਲਣ 'ਤੇ, ਮੂਲ ਪੱਟੀ ਦਾ `method` ਅਪਡੇਟ ਕਰੋ।
- `state` ਖਾਤੇ ਦੀ ਹਾਲਤ ਦਰਸਾਉਂਦਾ ਹੈ। `CURRENT` (2) ਮੌਜੂਦਾ ਖਾਤਾ, `SIGNIN` (1) ਬਾਕੀ ਲਾਗਇਨ ਖਾਤੇ, `EXITED` (0) ਬਾਹਰ ਕੱਢੇ ਖਾਤੇ। ਵੱਧ ਤੋਂ ਵੱਧ ਇੱਕ ਪੱਟੀ ਮੌਜੂਦਾ ਖਾਤਾ ਹੋ ਸਕਦੀ ਹੈ।
- `method` ਲਾਗਇਨ ਤਰੀਕੇ ਦਾ ਅੰਕਿਤ ਨੰਬਰ ਹੈ। ਈਮੇਲ ਲਈ `EMAIL` (1), ਫ਼ੋਨ ਪਾਸਵਰਡ ਲਈ `PHONE` (5), SMS ਲਈ `SMS` (4)। ਟ੍ਰਦਾਈਜ਼ ਪਾਰਟੀ ਲਾਗਇਨ 'ਤੇ ਸਿੱਧੇ `setProvider` ਦਾ ਪਲੈਟਫਾਰਮ ID ਭਰੋ।
- `account` ਈਮੇਲ ਜਾਂ ਫ਼ੋਨ ਨੰਬਰ ਸ্ট੍ਰਿੰਗ ਹੈ, ਲਿਸਟ ਡਿਸਪਲੇਅ ਅਤੇ ਦੁਬਾਰਾ ਲਾਗਇਨ 'ਤੇ ਬੈਕਫਿੱਲ ਲਈ। ਫ਼ੋਨ ਨੰਬਰ 'ਤੇ ਏਰੀਆ ਕੋਡ ਅਤੇ ਪਹਿਲਾ ਜ਼ੀਰੋ ਰੱਖਣਾ ਹੈ। ਖਾਤਾ ਨਿਕਨੇਮ ਨਾਲ ਬਰਾਬਰ ਹੋਣ 'ਤੇ ਸਿਰਫ਼ ਇੱਕ ਵਾਰ ਦਿਖਾਉਣਾ ਹੈ।
- `avatar` ਵਿਕਲਪੀ [ਆਵਟਾਰ](https://webc.site/zh/ui/Avatar) ਇਮੇਜ਼ ਐਡਰੈਸ ਹੈ। ਟ੍ਰਦਾਈਜ਼ ਪਾਰਟੀ ਖਾਤਾ ਆਵਟਾਰ ਰੱਖਣ 'ਤੇ ਪੰਜਵੇਂ ਕਾਲਮ 'ਤੇ ਖਾਲੀ ਸਟ੍ਰਿੰਗ ਭਰੋ, ਬਿਨਾਂ ਆਵਟਾਰ 'ਤੇ ਚੌਥੇ ਕਾਲਮ 'ਤੇ ਖਤਮ ਕਰ ਸਕਦੇ ਹੋ। ਐਡਰੈਸ ਨਾ ਦਿੱਤਾ ਜਾਂ ਲੋਡ ਫੇਲ ਹੋਣ 'ਤੇ ਆਵਟਾਰ, ਨਿਕਨੇਮ ਦਾ ਪਹਿਲਾ ਅੱਖਰ ਜਾਂ ਪਲੇਸਹੋਲਡਰ ਇਮੇਜ਼ ਨਾ ਦਿਖਾਈ ਦੇਵੇ। ਆਵਟਾਰ ਪੱਟੀ ਦੇ ਅਖੀਰ 'ਤੇ ਹੁੰਦਾ ਹੈ, ਬਾਹਰ ਕੱਢੇ ਖਾਤੇ ਦਾ ਆਵਟਾਰ ਗ੍ਰੇ 'ਚ ਦਿਸਦਾ ਹੈ।

ਉਦਾਹਰਣ ਵਜੋਂ, `[1042, 'ਲਿਨ ਸ਼ਿਆ', CURRENT, 15]` ਵਿੱਚ `1042` ਉਪਭੋਗਤਾ ਦੀ ਪਛਾਣ ਕਰਦਾ ਹੈ ਅਤੇ `15` ਵੀਚੈਟ ਦੀ ਪਛਾਣ ਕਰਦਾ ਹੈ। ਬੈਕਐਂਡ ਸਿਰਫ਼ ਪਲੇਟਫ਼ਾਰਮ ID ਵਾਪਸ ਕਰਦਾ ਹੈ, ਅਤੇ ਸੂਚੀ ਤੇ ਲਾਗਇਨ ਬਟਨ `setProvider` ਦੇ ਪਲੇਟਫ਼ਾਰਮ ਨਾਮ ਦੀ ਸਾਂਝੀ ਵਰਤੋਂ ਕਰਦੇ ਹਨ; ਚੀਨੀ ਵਿੱਚ 「ਵੀਚੈਟ」 ਅਤੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ 「WeChat」 ਦਿਖਾਇਆ ਜਾਂਦਾ ਹੈ। ਇੰਟਰਫ਼ੇਸ ਵਿੱਚ ਉਪਭੋਗਤਾ ID ਜਾਂ ਪਲੇਟਫ਼ਾਰਮ ID ਨਹੀਂ ਦਿਖਾਇਆ ਜਾਂਦਾ।

## ਸਵਿੱਚ, ਸਾਈਨ ਆਉਟ ਅਤੇ ਹਟਾਉਣਾ

- `switchAccount(uid)` ਲਾਗਇਨ ਖਾਤੇ 'ਤੇ ਸਵਿੱਚ ਕਰੋ ਜਾਂ ਮੌਜੂਦਾ ਖਾਤਾ ਖੋਲ੍ਹੋ, ਸਫਲ ਹੋਣ 'ਤੇ `[uid, name]` ਫਿਰਦਾ ਹੈ।
- `signout(uid)` ਇੱਕ ਖਾਤਾ ਸਾਈਨ ਆਉਟ ਕਰੋ, ਸਫਲ ਹੋਣ 'ਤੇ `ACCEPTED` ਫਿਰਦਾ ਹੈ, ਉਹ ਪੱਟੀ ਰੱਖੋ ਅਤੇ ਹਾਲਤ `EXITED` ਕਰੋ।
- `signoutAll()` ਇਸ ਡਿਵਾਈਸ 'ਤੇ ਸਾਰੇ ਖਾਤੇ ਸਾਈਨ ਆਉਟ ਕਰੋ, ਸਫਲ ਹੋਣ 'ਤੇ `ACCEPTED` ਫਿਰਦਾ ਹੈ, ਸਾਰੇ ਰਿਕਾਰਡ ਰੱਖੋ।
- `forget(uid)` ਸਰਵਰ ਤੋਂ ਲੋਕਲ ਲਿਸਟ 'ਚ ਬਾਹਰ ਕੱਢੇ ਖਾਤੇ ਦਾ ਡਿਸਪਲੇਅ ਰਿਕਾਰਡ ਹਟਾਓ, ਸਫਲ ਹੋਣ 'ਤੇ `ACCEPTED` ਫਿਰਦਾ ਹੈ। ਯੂਜ਼ਰ ਦੁਬਾਰਾ ਲਾਗਇਨ ਕਰ ਸਕਦਾ ਹੈ।

`ACCEPTED` ਦਾ ਮੁੱਲ `1` ਹੈ। ਉਪਰੋਕਤ ਓਪਰੇਸ਼ਨਾਂ ਨੂੰ ਅਸਵੀਕਾਰ ਹੋਣ 'ਤੇ `REJECTED` (0) ਫਿਰਦਾ ਹੈ, ਬੇਨਤੀ ਗਲਤੀ 'ਤੇ ਗਲਤੀ ਫਿੰਕ। ਓਪਰੇਸ਼ਨ ਦੌਰਾਨ ਬਟਨ ਆਪਣੀ ਜਗ੍ਹਾ 'ਤੇ [Load](https://webc.site/zh/ui/Load) ਐਨੀਮੇਸ਼ਨ ਦਿਸਾਉਂਦਾ ਹੈ। ਸਫਲ ਹੋਣ 'ਤੇ ਲਿਸਟ ਦੁਬਾਰਾ ਖੋਜੋ, ਅਸਫਲ 'ਤੇ ਰੀਟਰਾਈ ਆਗਿਆ ਹੈ।

ਡਾਇਲਾਗ ਬੰਦ ਕਰਨਾ ਸਿਰਫ਼ ਇੰਟਰਫੇਸ ਦੀ ਰਾਹਤ ਖਤਮ ਕਰਦਾ ਹੈ। ਭੇਜੇ ਚੁੱਕੇ ਲਾਗਇਨ, ਰਜਿਸਟ੍ਰੇਸ਼ਨ, ਪਾਸਵਰਡ ਰੀਸੈਟ, ਸਵਿੱਚ, ਸਾਈਨ ਆਉਟ ਅਤੇ ਹਟਾਉਣ ਦੇ ਓਪਰੇਸ਼ਨ ਜਾਰੀ ਰਹਿੰਦੇ ਹਨ। ਸੈਸ਼ਨ ਬਦਲਾਅ ਸਫਲ ਹੋਣ 'ਤੇ, Auth ਹਜ਼ੂਰ ਥੀਏਂਸ਼ਨ 'ਤੇ ਖਾਤਿਆਂ ਦੀ ਲਿਸਟ ਅਪਡੇਟ ਕਰਦਾ ਹੈ ਅਤੇ ਹੋਰ ਟੈਬਾਂ ਨੂੰ ਆਗਿਆ ਦਿੰਦਾ ਹੈ। ਸਿਰਫ਼ ਵੈਰੀਫਿਕੇਸ਼ਨ ਕੋਡ ਭੇਜਣ ਦਾ `send` ਕਾਲਬੈਕ `AbortSignal` ਲੈਂਦਾ ਹੈ।

## ਲਾਗਇਨ ਤਰੀਕੇ ਚਾਹੀਦੇ ਮੁਤਾਬਕ ਚਾਲੂ ਕਰੋ

ਹਰ channel ਦਾ configuration ਇੱਕ ਵਾਰ ਹੀ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਲੌਗਿਨ ਵੈਰੀਫਿਕੇਸ਼ਨ ਅਸਫਲ ਹੋਣ 'ਤੇ `REJECTED` (0) ਮਿਲਦਾ ਹੈ, ਅੰਡਰੈਜਿਸਟਰਡ ਅਕਾਊਂਟ ਲਈ `NOT_REGISTERED` (-1) ਮਿਲਦਾ ਹੈ, ਰਿਕੁੈਸ਼ਟ ਵਿਅਤਿਅਾਸ਼ਤਾ 'ਤੇ error throw ਹੁੰਦਾ ਹੈ। ਸਾਰੇ constants `./ui/Auth/_.js` ਤੋਂ import ਕੀਤੇ ਜਾਂਦੇ ਹਨ।

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` ਨਾਲ email-password ਲੌਗਿਨ ਐਨੇਬਲ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।
- `setSms(loginSms, loginPhone, send, reset?, signup?)` ਨਾਲ SMS ਅਤੇ phone-password ਲੌਗਿਨ ਦਾ configuration ਇੱਕੋ ਜਗ੍ਹਾ 'ਤੇ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।
- ਸਿਰਫ਼ phone-password ਲਈ `setSms(undefined, loginPhone)` call ਕਰੋ। ਸਿਰਫ਼ SMS ਲਈ `setSms(loginSms, undefined, sendSms)` call ਕਰੋ। ਲੌਗਿਨ page 'ਤੇ [TabLine](https://webc.site/zh/ui/TabLine) ਨਾਲ channel switch ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਦੋਵੇਂ phone ਲੌਗਿਨ methods ਐਨੇਬਲ ਹੋਣ 'ਤੇ, "ਫ਼ੋਨ ਲੌਗਿਨ" ਦੇ ਪਾਸੇ [DropChoice](https://webc.site/zh/ui/DropChoice) ਨਾਲ switch ਕੀਤਾ ਜਾਂਦਾ ਹੈ। Title ਭਾਹਰੇ ਰਹਿੰਦਾ ਹੈ, arrow ਦਰਸਾਉਂਦਾ ਹੈ ਕਿ ਵਰਤਮਾਨ method ਕੌਣ ਹੈ। Phone number ਸੰਭਾਲਿਆ ਜਾਂਦਾ ਹੈ, password ਅਤੇ verification code clear ਕੀਤੀ ਜਾਂਦੀ ਹੈ।
- ਦੁਬਾਰਾ configuration ਕਰਨ 'ਤੇ ਪੂਰਾ channel replace ਹੁੰਦਾ ਹੈ। `offEmail()`, `offSms()` ਜਾਂ `offProvider()` call ਕਰਕੇ ਪੂਰੀ callback group ਨੂੰ deregister ਕੀਤਾ ਜਾਂਦਾ ਹੈ।

## ਫ਼ੋਨ ਕੰਟਰੀ ਕੋਡ

Phone-password ਲੌਗਿਨ, SMS ਲੌਗਿਨ, registration ਅਤੇ password reset [InputPhone](https://webc.site/zh/ui/InputPhone) ਸਾਂਝਾ ਵਰਤਦੇ ਹਨ। ਕੰਟਰੀ ਕੋਡ, region name ਜਾਂ two-letter region code ਟਾਈਪ ਕਰਕੇ filter ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ, phone number field 'ਤੇ ਪੂਰਾ number paste ਵੀ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ। Login method ਜਾਂ interface language ਬਦਲਣ 'ਤੇ ਪਹਿਲਾਂ ਭਰਿਆ number ਅਤੇ ਕੰਟਰੀ ਕੋਡ ਸੰਭਾਲਿਆ ਜਾਂਦਾ ਹੈ।

Auth `setName('auth')` call ਕਰਦਾ ਹੈ ਅਤੇ ਅੰਤਮ phone number, ਕੰਟਰੀ ਕੋਡ ਅਤੇ region ਨੂੰ device 'ਤੇ `localStorage` ਦੇ `webc:phone:auth` 'ਚ save ਕਰਦਾ ਹੈ। Same-origin tabs ਵਿੱਚ sync ਹੁੰਦਾ ਹੈ, password ਅਤੇ verification code save ਨਹੀਂ ਹੁੰਦੇ। ਕਿਸੇ ਵਿਸ਼ੇਸ਼ account ਲਈ ਦੁਬਾਰਾ login ਕਰਨ 'ਤੇ ਪਹਿਲਾਂ ਉਹ account ਭਰਿਆ ਜਾਂਦਾ ਹੈ। ਕੋਈ record ਨਾ ਹੋਣ 'ਤੇ, ਵਰਤਮਾਨ interface language ਤੋਂ default ਕੰਟਰੀ ਕੋਡ estimate ਕੀਤਾ ਜਾਂਦਾ ਹੈ। Phone number clear ਕਰਨ 'ਤੇ ਕੰਟਰੀ ਕੋਡ ਸੰਭਾਲਿਆ ਜਾਂਦਾ ਹੈ। Shared device 'ਤੇ ਦੂਜੇ ਲੋਕਾਂ ਨੂੰ ਵੀ save ਕੀਤੇ number ਦਿਖਦੇ ਹਨ।

ਸਾਰੇ phone callbacks + sign ਅਤੇ ਕੰਟਰੀ ਕੋਡ ਵਾਲੀ string accept ਕਰਦੇ ਹਨ। ਉਦਾਹਰਨ ਲਈ +86 ਚੁਣਨ ਅਤੇ `13800000000` ਭਰਨ 'ਤੇ, send ਕਰਨ 'ਤੇ `sendSms(SMS, '+8613800000000', signal)` call ਹੁੰਦਾ ਹੈ, verify ਕਰਨ 'ਤੇ `loginSms('+8613800000000', '123456')` call ਹੁੰਦਾ ਹੈ। Account list ਵੀ ਇਸ format 'ਚ ਭਰਿਆ ਜਾਂਦਾ ਹੈ। ਕੰਟਰੀ ਕੋਡ ਬਦਲਣ 'ਤੇ verification code clear ਹੁੰਦੀ ਹੈ, ਪਹਿਲਾਂ ਵਾਲੇ number ਵੱਲ ਵਾਪਸ ਜਾਣ 'ਤੇ ਪਹਿਲਾਂ ਦਾ resend countdown ਜਾਰੀ ਰਹਿੰਦਾ ਹੈ।

## Registration ਅਤੇ Password Reset

Email ਅਤੇ phone ਦੋਵੇਂ ਹੇਠ ਲਿਖੇ callback format ਸਾਂਝੇ ਵਰਤਦੇ ਹਨ। `account` ਵਰਤਮਾਨ channel ਦਾ email ਜਾਂ phone number ਹੈ, `code` leading zeros ਵਾਲੀ verification code string ਹੈ। ਵੈਰੀਫਿਕੇਸ਼ਨ ਅਸਫਲ ਹੋਣ 'ਤੇ `REJECTED` ਮਿਲਦਾ ਹੈ, ਰਿਕੁੈਸ਼ਟ ਵਿਅਤਿਅਾਸ਼ਤਾ 'ਤੇ error throw ਹੁੰਦਾ ਹੈ।

- `send(kind, account, signal)` ਸਫਲ ਹੋਣ 'ਤੇ ਅਗਲੇ allowed send ਤੱਕ ਦੇ seconds ਮੋੜਦਾ ਹੈ। Demo 'ਚ default `60` ਮੋੜਿਆ ਜਾਂਦਾ ਹੈ, production 'ਚ server ਤੋਂ ਮਿਲੇ seconds 'ਤੇ ਗਣਨਾ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। `kind` SMS login `SMS` (4), registration `SIGNUP` (2) ਜਾਂ password reset `RESET` (3) ਹੋ ਸਕਦਾ ਹੈ। [InputCode](https://webc.site/zh/ui/InputCode) use, channel ਅਤੇ account ਅਨੁਸਾਰ ਵੱਖ-ਵੱਖ timer ਚਲਾਉਂਦਾ ਹੈ, send ਹੋਣ ਦੇ ਦੌਰਾਨ ਅਤੇ countdown 'ਚ send button disable ਰਹਿੰਦਾ ਹੈ।
- `reset(account, newPassword, code)` ਸਫਲ ਹੋਣ 'ਤੇ `ACCEPTED` ਮੋੜਦਾ ਹੈ। ਇਸ channel 'ਤੇ verification code send ਅਤੇ password login ਦੋਵੇਂ configure ਹੋਣੇ ਚਾਹੀਦੇ ਹਨ। Success ਤੋਂ ਬਾਅਦ ਉਸ channel ਦਾ password login page ਮਿਲਦਾ ਹੈ।
- `signup(account, name, password, code)` register ਅਤੇ login ਕਰਦਾ ਹੈ, success 'ਤੇ `[uid, name]` ਮੋੜਦਾ ਹੈ। ਇਸ channel 'ਤੇ verification code send configure ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ। Login 'ਤੇ `NOT_REGISTERED` ਮਿਲਣ 'ਤੇ registration process 'ਚ ਜਾ ਸਕਦੇ ਹੋ। ਸਿਰਫ਼ registration ਐਨੇਬਲ ਹੋਣ 'ਤੇ, `setEmail(loginEmail, send, undefined, signup)` call ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।
- Register ਜਾਂ password reset 'ਤੇ click ਕਰਨ 'ਤੇ, ਉਸ operation 'ਚ available channels ਦੇ ਅਧਾਰ 'ਤੇ entry point ਤੈਅ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਦੋਵੇਂ supported ਹੋਣ 'ਤੇ ਪਹਿਲਾਂ phone number ਜਾਂ email ਚੁਣਿਆ ਜਾਂਦਾ ਹੈ, ਸਿਰਫ਼ ਇੱਕ ਹੋਣ 'ਤੇ ਸਿੱਧਾ ਭਰਿਆ ਜਾਂਦਾ ਹੈ, ਕੋਈ available channel ਨਾ ਹੋਣ 'ਤੇ entry point ਲੁਕਾਇਆ ਜਾਂਦਾ ਹੈ। Selection page ਤੋਂ ਵਾਪਸ ਆਉਣ 'ਤੇ email ਅਤੇ phone number ਵੱਖ-ਵੱਖ ਸੰਭਾਲੇ ਜਾਂਦੇ ਹਨ। Password field [InputPassword](https://webc.site/zh/ui/InputPassword) ਦੁਬਾਰਾ ਵਰਤਦਾ ਹੈ।
- `agreementUrl` ਦੇਣ 'ਤੇ, register button ਦੇ ਹੇਠਾਂ "User Agreement" ਦਿਖਾਈ ਜਾਂਦਾ ਹੈ। Click ਕਰਨ 'ਤੇ [BoxMd](https://webc.site/zh/ui/BoxMd) ਨਾਲ document ਖੁੱਲ੍ਹਦੀ ਹੈ, address 'ਚ `$LANG` ਵਰਤਮਾਨ language ਨਾਲ replace ਹੁੰਦਾ ਹੈ। Agreement band ਕਰਨ 'ਤੇ original form ਅਤੇ verification code countdown ਸੰਭਾਲੇ ਰਹਿੰਦੇ ਹਨ। Address ਛੱਡਣ 'ਤੇ ਪੂਰੀ row ਲੁਕਾਈ ਜਾਂਦੀ ਹੈ।

## ਥਰਡ-ਪਾਰਟੀ ਲੌਗਿਨ

`setProvider(authorize, provider_li)` list order 'ਚ platforms ਦਿਖਾਉਂਦਾ ਹੈ। Authorization callback `authorize(type_id, uid)` ਹੈ।

- Platform button 'ਤੇ click ਕਰਨ 'ਤੇ `uid` `0` ਹੁੰਦਾ ਹੈ। Logged-out account ਤੋਂ re-authorize ਕਰਨ 'ਤੇ ਉਸ row ਦਾ numeric user ID pass ਕੀਤਾ ਜਾਂਦਾ ਹੈ, ਤਾਂ ਜੋ same platform 'ਤੇ multiple accounts be alag ਕੀਤੇ ਜਾ ਸਕਣ।
- Authorization success 'ਤੇ `[uid, name]` ਮਿਲਦਾ ਹੈ। ਉਦਾਹਰਨ ਲਈ, user "ਲਿਨ ਖਿਆ" WeChat login ਕਰਨ 'ਤੇ, main row 'ਚ "ਲਿਨ ਖਿਆ" ਅਤੇ secondary row 'ਚ "WeChat" ਦਿਖਦਾ ਹੈ।
- User authorization cancel ਕਰਨ 'ਤੇ ਸਿਰਫ਼ `return` ਜਾਂ `null` ਮੋੜੋ। Popup original page, ਭਰਿਆ ਹੁਆ content ਅਤੇ original prompt ਬਣਾ ਰਖਦਾ ਹੈ, ਦੁਬਾਰਾ try ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ। ਸਿਰਫ਼ explicit `NOT_REGISTERED` ਮੋੜਣ 'ਤੇ configuration ਅਨੁਸਾਰ registration process 'ਚ ਜਾਣਾ ਸੰਭਵ ਹੈ।
- Platform ਦਾ type ID server-side account record 'ਚ `method` ਨਾਲ equal ਹੁੰਦਾ ਹੈ, mutually exclusive ਅਤੇ `1` ਤੋਂ `5` ਤੱਕ ਬਚਾਏ positive integers use ਕੀਤੇ ਜਾਂਦੇ ਹਨ।

```js
const offProvider = setProvider(authorize, [
  ['ਕੰਪਨੀ ਅਕਾਊਂਟ', 'CompanyLogin', 21],
  ['ਪਾਰਟਨਰ', 'PartnerLogin', 22]
])
```

ਹਰ row `[display name, CSS class name, type ID]` ਹੈ। Icons SVG background image 'ਚ use ਕੀਤੇ ਜਾਂਦੇ ਹਨ। Same class name [DropBar](https://webc.site/zh/ui/DropBar) inline button ਅਤੇ [DropGrid](https://webc.site/zh/ui/DropGrid) popup panel ਦੋਵੇਂ 'ਤੇ apply ਹੁੰਦੀ ਹੈ।

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/providers.js` ਨੌਂ ਪਲੇਟਫਾਰਮਾਂ ਦੀ ਉਦਾਹਰਨ ਸੂਚੀ ਪ੍ਰਦਾਨ ਕਰਦਾ ਹੈ ਅਤੇ ਸੰਬੰਧਿਤ ਸਟਾਈਲਾਂ ਨੂੰ ਇੰਪੋਰਟ ਕਰਦਾ ਹੈ। ਕਾਰੋਬਾਰੀ ਲੋੜਾਂ ਅਨੁਸਾਰ ਚੋਣ, ਕ੍ਰਮ ਅਤੇ ਕਿਸਮ ID ਸੋਧੇ ਜਾ ਸਕਦੇ ਹਨ। ਪੂਰੀ ਤਰ੍ਹਾਂ ਕਸਟਮਾਈਜ਼ ਕਰਨ ਲਈ ਸਿਰਫ਼ `setProvider` ਇੰਪੋਰਟ ਕਰਕੇ ਆਪਣੀਆਂ ਸਟਾਈਲਾਂ ਪ੍ਰਦਾਨ ਕਰੋ।

## ਸੈਸ਼ਨ ਅਤੇ ਸਿੰਕ੍ਰੋਨਾਈਜ਼ੇਸ਼ਨ

- `onAuth(renderUser, showError?)` ਪਹਿਲੀ ਵਾਰ ਸਬਸਕ੍ਰਾਈਬ ਕਰਨ ਤੇ ਖਾਤੇ ਦੀ ਜਾਂਚ ਕਰਦਾ ਹੈ, ਫਿਰ ਮੌਜੂਦਾ ਯੂਜ਼ਰ ID ਅਤੇ ਸੂਚੀ ਨੂੰ `renderUser(uid, rows)` ਵਿੱਚ ਪਾ ਕੇ ਭੇਜਦਾ ਹੈ। ਜੇ ਮੌਜੂਦਾ ਖਾਤਾ ਨਹੀਂ ਹੈ ਤਾਂ ID `0` ਹੁੰਦੀ ਹੈ। ਜਾਂਚ ਅਸਫਲ ਹੋਣ ’ਤੇ ਸਿਰਫ਼ `showError(error)` ਕਾਲ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਦੋਵਾਂ ਕਾਲਬੈਕਾਂ ਨੂੰ ਕੋਈ ਮੁੱਲ ਵਾਪਸ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ।
- `setBroadcast('app:auth')` ਇੱਕੋ ਮੂਲ-ਯੂਆਰਐਲ ਵਾਲੇ ਟੈਬਾਂ ਵਿੱਚ ਸਿੰਕ੍ਰੋਨਾਈਜ਼ੇਸ਼ਨ ਚਾਲੂ ਕਰਦਾ ਹੈ। ਚੈਨਲ ਸਿਰਫ਼ ਰਿਫ੍ਰੈਸ਼ ਨੋਟੀਫਿਕੇਸ਼ਨ ਭੇਜਦਾ ਹੈ, ਹਰੇਕ ਪੰਨਾ ਆਪ ਖਾਤਾ ਦੀ ਜਾਂਚ ਕਰਦਾ ਹੈ। ਜਦੋਂ ਐਪਲੀਕੇਸ਼ਨ ਕਿਸੇ ਹੋਰ ਸਥਾਨ ’ਤੇ ਸੈਸ਼ਨ ਬਦਲਦੀ ਹੈ, ਤਾਂ `await authRefresh()` ਕਾਲ ਕਰੋ। ਇਹ ਮੌਜੂਦਾ ਰਿਫ੍ਰੈਸ਼ ਪੂਰੀ ਹੋਣ ਤੱਕ ਉਡੀਕ ਕਰਦਾ ਹੈ, ਸੂਚੀ `onAuth` ਰਾਹੀਂ ਪਹੁੰਚਦੀ ਹੈ।
- `init`, `onAuth` ਅਤੇ ਹਰੇਕ `setXxx` ਇੱਕ ਵੱਖਰਾ ਕਲੀਨਅੱਪ ਫੰਕਸ਼ਨ ਵਾਪਸ ਕਰਦੇ ਹਨ। ਪੰਨੇ ਤੋਂ ਬਾਹਰ ਜਾਂਦੇ ਵੇਲੇ `offWatch()` ਕਾਲ ਕਰਕੇ ਸਬਸਕ੍ਰਿਪਸ਼ਨ ਰੱਦ ਕਰੋ। ਐਪਲੀਕੇਸ਼ਨ ਬਦਲਦੇ ਵੇਲੇ `offAccounts()`, `offEmail()` ਆਦਿ ਕਾਲ ਕਰਕੇ ਕੌਨਫਿਗ ਮੁਕਤ ਕਰੋ।
- ਵੱਖਰੇ ਲੌਗਇਨ ਇੰਸਟੈਂਸ ਦੀ ਲੋੜ ਹੋਣ ’ਤੇ ਨਾਮਿਤ ਐਕਸਪੋਰਟ `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')` ਵਰਤੋਂ। `methods(channel)` ਉਸ ਚੈਨਲ ਦਾ ਕਾਲਬੈਕ ਐਰੇ ਵਾਪਸ ਕਰਦਾ ਹੈ, `providerLi()` `[ਅਧਿਕਾਰਿਤ ਫੰਕਸ਼ਨ, ਪਲੇਟਫਾਰਮ ਸੂਚੀ]` ਵਾਪਸ ਕਰਦਾ ਹੈ, `renderAvatar` ਖਾਤੇ ਦਾ ਐਵਾਟਾਰ ਰੈਂਡਰ ਕਰਦਾ ਹੈ, `phone_name` ਫੋਨ ਨੰਬਰ ਡ੍ਰਾਫਟ ਦਾ ਨਾਮ ਹੈ। ਇਹ ਇੱਕ ਵੱਖਰੇ ਇੰਸਟੈਂਸ ਦਾ `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]` ਵਾਪਸ ਕਰਦਾ ਹੈ; ਮੋਡੀਊਲ ਦਾ ਡਿਫਾਲਟ ਐਕਸਪੋਰਟ `setEmail`, `setSms` ਅਤੇ `setProvider` ਨਾਲ ਐਪਲੀਕੇਸ਼ਨ-ਪੱਧਰੀ ਇੰਸਟੈਂਸ ਸਾਂਝਾ ਕਰਦਾ ਹੈ।

## ਪੌਪਅੱਪ ਅਤੇ ਇੰਬੈੱਡਡ

`authOpen(dom?)` ਪਹਿਲਾਂ ਹੀ [Box](https://webc.site/zh/ui/Box) ਨਾਲ ਬੱਝਿਆ ਹੋਇਆ ਹੈ, ਡਿਫਾਲਟ ਤੌਰ ’ਤੇ ਪੰਨੇ ਦੇ ਰੂਟ ਨੋਡ ’ਤੇ ਮਾਊਂਟ ਹੁੰਦਾ ਹੈ। ਲੌਗਇਨ ਜਾਂ ਸਵਿੱਚ ਸਫਲ ਹੋਣ ’ਤੇ `[uid, name]` ਵਾਪਸ ਕਰਦਾ ਹੈ; ਬੰਦ ਹੋਣ, ਰੱਦ ਹੋਣ ਜਾਂ ਅਜੇ ਇਨੀਸ਼ੀਅਲਾਈਜ਼ ਨਾ ਹੋਣ ’ਤੇ `false` ਵਾਪਸ ਕਰਦਾ ਹੈ। ਬੰਦ ਹੋਣ ਤੋਂ ਬਾਅਦ ਫੋਕਸ ਮੁੜ ਮਿਲਦਾ ਹੈ। ਪੰਨਾ ਅਨਮਾਊਂਟ ਹੋਣ ਤੇ ਪੌਪਅੱਪ ਨੂੰ ਹੱਥੀਂ ਬੰਦ ਕਰਨ ਦੀ ਲੋੜ ਹੋਵੇ ਤਾਂ `const [result, close] = authDialog(dom)` ਕਾਲ ਕਰੋ, `await result` ਨਾਲ ਉਹੀ ਨਤੀਜਾ ਪ੍ਰਾਪਤ ਕਰੋ।

ਇੰਬੈੱਡ ਕਰਨ ਲਈ ਡਿਫਾਲਟ ਐਕਸਪੋਰਟ `Auth` ਵਰਤੋਂ। `const unmount = Auth(dom, onDone)` ਕਾਲ ਕਰਕੇ ਮਾਊਂਟ ਕਰੋ, ਸਫਲਤਾ ’ਤੇ ਵਿਕਲਪਿਕ ਕਾਲਬੈਕ `onDone([uid, name])` ਚਲਾਈ ਜਾਂਦੀ ਹੈ। ਪੰਨੇ ਤੋਂ ਬਾਹਰ ਜਾਂਦੇ ਵੇਲੇ `unmount()` ਕਾਲ ਕਰੋ।

## ਲੌਗਇਨ ਲੋੜੀਂਦੇ ਅਨੁਰੋਧਾਂ ਲਈ ਆਪਣੇ ਆਪ ਪੌਪਅੱਪ

`webc add api` ਚਲਾਓ ਅਤੇ ਐਪਲੀਕੇਸ਼ਨ ਦੇ ਐਂਟਰੀ ਪੁਆਇੰਟ ’ਤੇ [init(url)](https://webc.site/zh/ui/api) ਨਿਭਾਓ। ਡਿਫਾਲਟ ਕੌਨਫਿਗ [Auth.hix](https://webc.site/zh/ui/Auth.hix) ਰਾਹੀਂ `NeedSignin` ਨੂੰ ਸੰਭਾਲਦੀ ਹੈ। ਇੱਕੋ ਵੇਲੇ ਆਉਣ ਵਾਲੇ ਅਨੁਰੋਧ ਇੱਕੋ ਪੌਪਅੱਪ ਸਾਂਝਾ ਕਰਦੇ ਹਨ, ਹਰੇਕ ਅਨੁਰੋਧ ਆਪਣੀ ਮੂਲ ਗਲਤੀ ਬਰਕਰਾਰ ਰੱਖਦਾ ਹੈ। ਲੌਗਇਨ ਤੋਂ ਬਾਅਦ ਪੁਨਰ-ਅਨੁਰੋਧ ਦੀ ਤੈਅ ਕਾਰੋਬਾਰੀ ਲੌਜਿਕ ਕਰਦੀ ਹੈ। ਸਿਰਫ਼ ਵੱਖਰਾ ਲੌਗਇਨ ਬਾਕਸ ਵਰਤਣ ’ਤੇ RPC ਕੌਨਫਿਗਰ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ।

ਜਨਰੇਟ ਕੀਤੇ ਲੌਗਇਨ RPC ਨੂੰ ਖਾਤਾ API ਨਾਲ ਬੱਝਾਉਂਦੇ ਵੇਲੇ ਮੂਲ ਰਿਟਰਨ ਮੁੱਲ ਬਰਕਰਾਰ ਰੱਖੋ। ਲੌਗਇਨ API ਨੂੰ ਮਹਿਮਾਨਾਂ ਲਈ ਵੀ ਕਾਲ ਹੋਣ ਦੀ ਆਗਿਆ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ।

```js
setEmail(loginRpc)
```

## ਡੈਮੋ ਖਾਤਾ ਅਤੇ ਪਾਸਵਰਡ

ਡੈਮੋ ਵਾਸਤਵਿਕ ਸਰਵਿਸ ਨਾਲ ਜੁੜਦਾ ਨਹੀਂ ਹੈ, ਅਸਲੀ ਪਾਸਵਰਡ ਦਰਜ ਨਾ ਕਰੋ। ਸ਼ੁਰੂਆਤੀ ਖਾਤਾ ਮੁੜ ਸਥਾਪਤ ਕਰਨ ਲਈ 「ਡੈਮੋ ਰੀਸੈੱਟ ਕਰੋ」 ’ਤੇ ਕਲਿੱਕ ਕਰੋ।

- Mira · `mira@example.com` · ਪਾਸਵਰਡ `demo` · ਮੌਜੂਦਾ ਖਾਤਾ
- Kai · `kai@example.com` · ਪਾਸਵਰਡ `demo` · ਲੌਗ ਇਨ ਹੋਇਆ ਹੋਇਆ ਹੈ, ਕਲਿੱਕ ਕਰਕੇ ਸਵਿੱਚ ਕਰੋ
- Alex · `demo@example.com` · ਪਾਸਵਰਡ `demo` · ਲੌਗ ਆਊਟ ਹੋਇਆ ਹੋਇਆ ਹੈ, ਕਲਿੱਕ ਕਰਕੇ ਮੁੜ ਲੌਗ ਇਨ ਕਰੋ
- ਈਮੇਲ ਲੌਗ ਇਨ ਪੰਨੇ ਉੱਤੇ `new@example.com` ਅਤੇ ਕੋਈ ਵੀ ਡੈਮੋ ਪਾਸਵਰਡ ਦਰਜ ਕਰੋ, ਜਮ੍ਹਾਂ ਕਰਨ ਤੋਂ ਬਾਅਦ「ਈਮੇਲ ਰਾਹੀਂ ਰਜਿਸਟਰ ਕਰੋ」ਚੁਣੋ, ਈਮੇਲ ਪਹਿਲਾਂ ਹੀ ਭਰੀ ਹੋਈ ਹੈ, ਨਿਕਨੇਮ ਅਤੇ ਪਾਸਵਰਡ ਆਪ ਚੁਣ
- ਤੀਜੇ-ਪੱਖ ਖਾਤਿਆਂ ਰਾਹੀਂ ਲਾਗਇਨ ਲਈ Google, Apple, GitHub, Microsoft, ਵੀਚੈਟ, Telegram, Discord, GitLab ਅਤੇ Facebook ਉਪਲਬਧ ਹਨ। ਹੋਰ ਲਾਗਇਨ ਵਿਧੀਆਂ ਅਜ਼ਮਾਉਣ ਲਈ ਡਰਾਪਡਾਊਨ ਤੀਰ 'ਤੇ ਕਲਿੱਕ ਕਰੋ। ਵੀਚੈਟ ਦਾ ਡੈਮੋ ਯੂਜ਼ਰ「ਲਿਨ ਸ਼ੀਆ」ਹੈ। ਭਾਸ਼ਾ ਬਦਲਣ ਨਾਲ ਸਿਰਫ਼ ਪਲਾਟਫਾਰਮ ਦੇ ਦਿਖਾਈ ਦੇਣ ਵਾਲੇ ਨਾਂ ਬਦਲਦੇ ਹਨ। ਸਾਰੀਆਂ ਅਧਿਕਾਰੀਕਰਨ ਪ੍ਰਕਿਰਿਆਵਾਂ ਸਥਾਨਕ ਤੌਰ 'ਤੇ ਸਿਮੂਲੇਟ ਕੀਤੀਆਂ ਹਨ।

## ਮਲਟੀ-ਟੈਬ ਸਿੰਕ੍ਰਨਾਈਜ਼ੇਸ਼ਨ

ਇੱਕੋ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਦੋ ਡੈਮੋ ਪੇਜ਼ ਖੋਲ੍ਹੋ ਅਤੇ ਹਰ ਇੱਕ ਵਿੱਚ ਖਾਤਿਆਂ ਦੀ ਸੂਚੀ ਖੋਲ੍ਹੋ। ਪਹਿਲੇ ਪੇਜ਼ 'ਤੇ Kai 'ਤੇ ਸਵਿੱਚ ਕਰੋ; ਦੂਜੇ ਪੇਜ਼ ਦਾ ਮੌਜੂਦਾ ਖਾਤਾ ਸਿੰਕ ਹੋ ਕੇ ਟਾੱਪ 'ਤੇ ਆ ਜਾਵੇਗਾ। ਹੁਣ ਲਾਗਆਊਟ ਕਰਨ ਜਾਂ ਖਾਤਾ ਹਟਾਉਣ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰੋ। ਭਰੀ ਜਾ ਰਹੀ ਲਾਗਇਨ, ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਫਾਰਮ ਵਿੱਚ ਦਰਜ ਕੀਤੀ ਜਾਣਕਾਰੀ ਬਣੇ ਰਹਿੰਦੀ ਹੈ।

ਡੈਮੋ ਸਮਾਨ-ਮੂਲ ਲੋਕਲ ਸਟੋਰੇਜ ਰਾਹੀਂ ਬੈਕਐਂਡ ਦਾ ਸਿਮੂਲੇਸ਼ਨ ਕਰਦੀ ਹੈ; ਖਾਤਿਆਂ ਦੀ ਸੂਚੀ ਵਿੱਚ ਸਿਰਫ਼ ਨੰਬਰਿਕ ID, ਲਾਗਇਨ ਸਥਿਤੀ ਅਤੇ ਲਾਗਇਨ ਵਿਧੀ ਸਾਂਝੀ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਫ਼ੋਨ ਨੰਬਰ ਵੱਖਰੇ ਤੌਰ 'ਤੇ `webc:phone:auth-demo` ਵਿੱਚ ਸੰਭਾਲਿਆ ਜਾਂਦਾ ਹੈ;「ਡੈਮੋ ਰੀਸੈੱਟ ਕਰੋ」'ਤੇ ਕਲਿੱਕ ਕਰਨ ਨਾਲ ਇਹ ਖਾਲੀ ਹੋ ਜਾਂਦਾ ਹੈ। ਨਿਕਨੇਮ ਅਤੇ ਪਾਸਵਰਡ ਸਿਰਫ਼ ਮੌਜੂਦਾ ਪੇਜ਼ ਦੀ ਮੈਮੋਰੀ ਵਿੱਚ ਸੰਭਾਲੇ ਜਾਂਦੇ ਹਨ; ਹੋਰ ਪੇਜ਼ 'ਤੇ ਆਪਣੇ ਬਣਾਏ ਖਾਤੇ「ਡੈਮੋ ਯੂਜ਼ਰ」ਵਜੋਂ ਦਿਖਾਈ ਦੇਣਗੇ। ਅਸਲੀ ਇੰਟੀਗ੍ਰੇਸ਼ਨ ਵਿੱਚ `setBroadcast` ਰਾਹੀਂ ਬ੍ਰੌਡਕਾਸਟ ਚੈਨਲ ਸੈੱਟ ਕਰੋ।

## ਲਾਗਇਨ ਅਤੇ ਖਾਤਾ ਪ੍ਰਬੰਧਨ

- ਮੌਜੂਦਾ ਖਾਤਾ ਹਮੇਸ਼ਾ ਪਹਿਲੀ ਸਥਿਤੀ 'ਤੇ ਰਹਿੰਦਾ ਹੈ। ਖਾਤੇ ਵਾਲੀ ਪੰਕਤੀ ਜਾਂ ਸੱਜੇ ਪਾਸੇ ਦੇ ਤੀਰ 'ਤੇ ਕਲਿੱਕ ਕਰਕੇ ਉਸ ਖਾਤੇ ਵਿੱਚ ਜਾਓ। ਲਾਗਆਊਟ ਕੀਤੇ ਖਾਤੇ 'ਤੇ ਕਲਿੱਕ ਕਰਕੇ ਦੁਬਾਰਾ ਲਾਗਇਨ ਕਰੋ।
- ਡੈਸਕਟਾਪ 'ਤੇ ਖਾਤੇ ਦੀ ਕਤਾਰ ਉੱਤੇ ਹੋਵਰ ਕਰਨ ਜਾਂ ਕੀਬੋਰਡ ਨਾਲ ਫੋਕਸ ਕਰਨ ਵੇਲੇ, ਐਵਾਟਾਰ ਦੀ ਥਾਂ 'ਤੇ ਕਾਰਵਾਈ ਬਟਨ ਦਿਖਾਈ ਦਿੰਦੇ ਹਨ। ਟੱਚ-ਸਕ੍ਰੀਨ ਡਿਵਾਈਸਾਂ 'ਤੇ ਕਾਰਵਾਈ ਬਟਨ ਹਮੇਸ਼ਾ ਦਿਖਾਈ ਦਿੰਦੇ ਹਨ। ਖਾਤੇ ਦੇ ਸੱਜੇ ਪਾਸੇ ਮੌਜੂਦ ਡਰਾਪਡਾਊਨ ਤਿਕੋਣ 'ਤੇ ਕਲਿੱਕ ਕਰਕੇ「ਲੌਗਆਉਟ」ਚੁਣੋ ਅਤੇ ਉਸ ਖਾਤੇ ਤੋਂ ਬਾਹਰ ਨਿਕਲੋ। ਕੂੜਦਾਨ 'ਤੇ ਕਲਿੱਕ ਕਰਕੇ ਲੌਗਆਉਟ ਕੀਤੇ ਖਾਤੇ ਦਾ ਦਿਖਾਈ ਦੇਣ ਵਾਲਾ ਰਿਕਾਰਡ ਹਟਾਓ।
- ਸੂਚੀ ਦੇ ਹੇਠਾਂ ਸੱਜੇ ਪਾਸੇ ਮੌਜੂਦ「ਸਾਰਿਆਂ ਤੋਂ ਲੌਗਆਉਟ」ਕਰਨ 'ਤੇ ਇਸ ਡਿਵਾਈਸ ਦੇ ਸਾਰੇ ਖਾਤਿਆਂ ਤੋਂ ਲੌਗਆਉਟ ਹੋ ਜਾਵੇਗਾ, ਪਰ ਰਿਕਾਰਡ ਬਰਕਰਾਰ ਰਹੇਗਾ। ਸਾਰਿਆਂ ਤੋਂ ਲੌਗਆਉਟ ਕਰਨ ਤੋਂ ਬਾਅਦ ਸਿਰਫ਼「ਖਾਤਾ ਜੋੜੋ」ਦਿਖਾਈ ਦੇਵੇਗਾ।
- ਜਦੋਂ ਖਾਤੇ ਵੱਧ ਹੋਣ, ਸੂਚੀ ਵਿਊਪੋਰਟ ਦੀ ਉਚਾਈ ਦਾ ਵੱਧ ਤੋਂ ਵੱਧ 40% ਹਿੱਸਾ ਲੈਂਦੀ ਹੈ। ਸਕ੍ਰੋਲ ਵ੍ਹੀਲ, ਟੱਚ ਜਾਂ ਡ੍ਰੈਗ ਕਰਕੇ ਸਕ੍ਰੋਲਬਾਰ ਰਾਹੀਂ ਸੂਚੀ ਦੇਖੀ ਜਾ ਸਕਦੀ ਹੈ।
- ਖੱਬੇ ਪਾਸੇ ਮੌਜੂਦ「ਖਾਤਾ ਜੋੜੋ」'ਤੇ ਕਲਿੱਕ ਕਰਕੇ ਲਾਗਇਨ ਫਾਰਮ ਖੋਲ੍ਹੋ ਅਤੇ ਉੱਪਰ ਖੱਬੇ ਪਾਸੇ ਮੌਜੂਦ ਵਾਪਸੀ ਤੀਰ 'ਤੇ ਕਲਿੱਕ ਕਰਕੇ ਖਾਤਾ ਸੂਚੀ ਵੱਲ ਮੁੜੋ। ਜਦੋਂ ਰਜਿਸਟਰੇਸ਼ਨ ਜਾਂ ਰੀਸੈੱਟ ਲਈ ਦੋ ਵਿਧੀਆਂ ਉਪਲਬਧ ਹੋਣ, ਫਾਰਮ ਦਾ ਵਾਪਸੀ ਤੀਰ ਪਹਿਲਾਂ ਚੋਣ ਪੰਨੇ 'ਤੇ ਅਤੇ ਫਿਰ ਮੂਲ ਲਾਗਇਨ ਵਿਧੀ ਵੱਲ ਮੁੜੇਗਾ। SMS ਲਾਗਇਨ ਤੋਂ ਰਜਿਸਟਰੇਸ਼ਨ ਵੱਲ ਜਾਣ ਤੋਂ ਬਾਅਦ ਵਾਪਸ ਆਉਣ 'ਤੇ ਮੋਬਾਈਲ ਨੰਬਰ ਬਰਕਰਾਰ ਰਹੇਗਾ, ਪਰ ਪੁਸ਼ਟੀ ਕੋਡ ਸਾਫ਼ ਹੋ ਜਾਵੇਗਾ।
- ਤੀਜੇ-ਪੱਖ ਲਾਗਇਨ ਬਟਨ ਉਪਲਬਧ ਚੌੜਾਈ ਅਨੁਸਾਰ ਇੱਕ ਕਤਾਰ ਵਿੱਚ ਲਾਏ ਜਾਂਦੇ ਹਨ। ਜਗ੍ਹਾ ਘੱਟ ਹੋਣ 'ਤੇ「ਹੋਰ ਲਾਗਇਨ ਵਿਧੀਆਂ」'ਤੇ ਕਲਿੱਕ ਕਰਕੇ ਆਇਕਨ ਪੈਨਲ ਖੋਲ੍ਹੋ, ਦਿਸ਼ਾ-ਕੁੰਜੀਆਂ ਨਾਲ ਪਲਾਟਫਾਰਮ ਚੁਣੋ ਅਤੇ ਲਾਗਇਨ ਕਰਨ ਲਈ Enter ਦਬਾਓ।
- ਈਮੇਲ ਲੌਗਇਨ ਅਤੇ ਮੋਬਾਈਲ ਲੌਗਇਨ ਵਿਚਕਾਰ ਸਵਿੱਚ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ। ਸਵਿੱਚ ਕਰਦੇ ਸਮੇਂ ਈਮੇਲ ਅਤੇ ਮੋਬਾਈਲ ਨੰਬਰ ਬਰਕਰਾਰ ਰਹਿੰਦੇ ਹਨ, ਜਦਕਿ ਪਾਸਵਰਡ ਅਤੇ ਪੁਸ਼ਟੀਕਰਨ ਕੋਡ ਸਾਫ਼ ਕਰ ਦਿੱਤੇ ਜਾਂਦੇ ਹਨ। ਪਾਸਵਰਡ ਸਫਲਤਾਪੂਰਵਕ ਰੀਸੈੱਟ ਹੋਣ ਤੋਂ ਬਾਅਦ, ਸੰਬੰਧਿਤ ਚੈਨਲ ਦੇ ਪਾਸਵਰਡ ਲੌਗਇਨ ਪੰਨੇ 'ਤੇ ਵਾਪਸ ਲਿਆਂਦਾ ਜਾਂਦਾ ਹੈ।
