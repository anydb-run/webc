# ਪਾਸਵਰਡ ਦਿਖਾਇਆ ਜਾ ਸਕਣ ਵਾਲਾ ਇਨਪੁੱਟ ਬਾਕਸ

ਵਿੱਸ਼ਾ `webc add InputPassword`। ਕੰਪੋਨੈਂਟ [Input](https://webc.site/zh/ui/Input) ਦਾ ਫਲੋਟਿੰਗ ਲੇਬਲ ਅਤੇ ਨੇਟਿਵ ਇਨਪੁੱਟ ਖੇਤਰ ਮੁੜ ਵਰਤਦਾ ਹੈ। ਸੱਜੇ ਪਾਸੇ ਦੀ ਅੱਖ ਆਈਕਨ 'ਤੇ ਕਲਿੱਕ ਕਰਕੇ ਪਾਸਵਰਡ ਦਿਖਾਓ ਜਾਂ ਲੁਕਾਓ; ਟਾਈਪ ਕੀਤਾ ਮੁੱਲ ਅਤੇ ਕਰਸਰ ਦੀ ਸਥਿਤੀ ਬਣੀ ਰਹਿੰਦੀ ਹੈ।

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('ਨਵਾਂ ਪਾਸਵਰਡ', 'ਕਿਰਪਾ ਕਰਕੇ ਨਵਾਂ ਪਾਸਵਰਡ ਖੋਜ਼ੋ')
```

- `InputPassword(dom, value?, cls?)` ਡੀਫੌਲਟ ਤੌਰ 'ਤੇ ਪਾਸਵਰਡ ਲੁਕਾਈ ਰੱਖਦਾ ਹੈ, ਸ਼ੁਰੂਆਤੀ ਮੁੱਲ ਖਾਲੀ ਹੁੰਦਾ ਹੈ। `cls` `Sm`, `Err` ਆਦਿ [Input ਸਟਾਈਲਾਂ](https://webc.site/zh/ui/Input) ਦਾ ਸਮਰਥਨ ਕਰਦਾ ਹੈ।
- ਲਾਗਇਨ ਡੀਫੌਲਟ ਤੌਰ 'ਤੇ `current-password` ਵਰਤਦਾ ਹੈ। ਰਜਿਸ਼ਟਰ ਜਾਂ ਪਾਸਵਰਡ ਰੀਸੈੱਟ ਕਰਦੇ ਸਮੇਂ `input.autocomplete` ਨੂੰ `new-password` 'ਤੇ ਸੈੱਟ ਕਰੋ।
- `init(label, hint?)` ਲੇਬਲ ਅਤੇ ਫੋਕਸ ਹਿੰਟ ਇੱਕ ਹੀ ਕਾਲ ਵਿੱਚ ਅੱਪਡੇਟ ਕਰਦਾ ਹੈ; ਹਿੰਟ ਛਡਣ 'ਤੇ ਪਿਛਲਾ ਹਿੰਟ ਮਿਟਾ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ। `$i18n` ਕਾਲਬੈਕ ਵਿੱਚ ਕਾਲ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ। ਵਿਯੋਕਤਰ ਬਟਨ ਦਾ ਸਕ੍ਰੀਨ ਰੀਡਰ ਟੈਕਸਟ ਕੰਪੋਨੈਂਟ ਆਪ ਖੁਦ ਅੱਪਡੇਟ ਕਰਦਾ ਹੈ।
- `input.disabled = true` ਸੈੱਟ ਕਰਨ ਨਾਲ ਵਿਯੋਕਤਰ ਬਟਨ ਲੁਕ ਜਾਂਦਾ ਹੈ। `unmount()` ਕਾਲ ਕਰਕੇ ਪਾਸਵਰਡ ਸਾਫ਼ ਕਰੋ, ਨੋਡ ਅਤੇ ਲਿਸ਼ਨਰ ਹਟਾਓ।
