# ਮੋਡਲ ਪੌਪ-ਅੱਪ (ਮਾਸਕ, ਬੰਦ ਕਰਨ ਵਾਲੇ ਬਟਨ ਅਤੇ Esc ਨਾਲ ਬੰਦ ਕਰਨ ਦਾ ਸਮਰਥਨ)

ਪੌਪ-ਅੱਪ ਵਿਚਕਾਰ ਦਿਖਾਈ ਦਿੰਦਾ ਹੈ, ਕਾਰਡ ਦੀ ਸਮੱਗਰੀ ਕਸਟਮਾਈਜ਼ ਕੀਤੀ ਜਾ ਸਕਦੀ ਹੈ। ਕਾਰਡ ਦੇ ਹੇਠਾਂ ਗੋਲ ਬੰਦ ਬਟਨ ਜਾਂ ਓਵਰਲੇ 'ਤੇ ਕਲਿੱਕ ਕਰਕੇ ਬੰਦ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ। ਕਈ ਪੌਪ-ਅੱਪ ਇਕੱਠੇ ਦਿਖੇ ਜਾਣ 'ਤੇ, `Esc` ਦਬਾਉਣ ਨਾਲ ਸਿਰਫ਼ ਸਭ ਤੋਂ ਉੱਪਰਲਾ ਬੰਦ ਹੁੰਦਾ ਹੈ।

## ਅੰਦਰ-ਸਥਿਤ ਕਾਰਡ

`boxCard(cls?)` ਕਾਲ ਕਰਕੇ ਪੌਪ-ਅੱਪ ਨਾਲ ਸਾਂਝੀ ਦਿੱਖ ਵਾਲਾ ਕਾਰਡ ਬਣਾਓ। `$add(dom, card)` ਨਾਲ ਪੇਜ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰੋ, ਸਮੱਗਰੀ ਕਾਲ ਕਰਨ ਵਾਲੇ ਵੱਲੋਂ ਮਾਊਂਟ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅੰਦਰ-ਸਥਿਤ ਕਾਰਡ ਵਿੱਚ ਓਵਰਲੇ, ਬੰਦ ਬਟਨ ਅਤੇ ਕੀਬੋਰਡ ਲਿਸਨਰ ਨਹੀਂ ਹੁੰਦੇ, ਇਹ ਫਾਰਮ ਪੂਰਵ-ਦ੍ਰਿਸ਼ ਲਈ ਢੁਕਵੇਂ ਹਨ।

## ਪਹਿਲਾਂ ਹੀ ਬੰਨ੍ਹੇ ਹੋਏ ਪੌਪ-ਅੱਪ

- [Confirm](https://webc.site/zh/ui/Confirm) ਵਿੱਚ `await Confirm(ਸਿਰਲੇਖ, ਵੇਰਵਾ)` ਰਾਹੀਂ ਉਪਭੋਗਤਾ ਦੀ ਪੁਸ਼ਟੀ ਦੀ ਉਡੀਕ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।
- [BoxMd](https://webc.site/zh/ui/BoxMd) ਵਿੱਚ `await BoxMd(url)` ਰਾਹੀਂ Markdown ਦਸਤਾਵੇਜ਼ ਦਿਖਾਓ।
- [Auth](https://webc.site/zh/ui/Auth) ਵਿੱਚ ਖਾਤਾ ਪ੍ਰਬੰਧਨ ਇਨੀਸ਼ੀਅਲਾਈਜ਼ ਕਰੋ ਅਤੇ ਲੋੜ ਅਨੁਸਾਰ ਰਜਿਸਟਰੇਸ਼ਨ ਤੇ ਲੌਗਇਨ ਵਿਧੀਆਂ ਸੈੱਟ ਕਰਨ ਤੋਂ ਬਾਅਦ ਸਿੱਧਾ `await authOpen()` ਕਾਲ ਕਰੋ।
- [Captcha](https://webc.site/zh/ui/Captcha) ਵਿੱਚ `const [, open] = init(load, submit)` ਵਰਤੋ, ਫਿਰ `await open()` ਕਾਲ ਕਰੋ।
- [I18n](https://webc.site/zh/ui/I18n) ਅਤੇ [Search](https://webc.site/zh/ui/Search) ਕ੍ਰਮਵਾਰ `i18nOpen` ਅਤੇ

## ਉਪਭੋਗਤਾ ਦੀ ਕਾਰਵਾਈ ਦੀ ਉਡੀਕ ਕਰੋ

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'ਪੁਸ਼ਟੀ'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)` ਵਿੱਚ `done()` ਕਾਲ ਕਰਨ ਨਾਲ ਪਾਸ ਹੋਣ ਦਾ ਸੰਕੇਤ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ ਅਤੇ `true` ਵਾਪਸ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਮਾਸਕ, ਬੰਦ-ਕਰਨ ਦਾ ਬਟਨ, Esc ਜਾਂ ਰੱਦ-ਕਰਨ ਵਾਲਾ ਸਿਗਨਲ — ਇਨ੍ਹਾਂ ਸਾਰਿਆਂ 'ਤੇ `false` ਵਾਪਸ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਬੰਦ ਕਰਨ ਵੇਲੇ ਪਹਿਲਾਂ ਸਮੱਗਰੀ ਨੂੰ ਅਨ-ਇੰਸਟਾਲ ਕਰੋ, ਮੂਲ ਫੋਕਸ ਬਹਾਲ ਕਰੋ, ਫਿਰ ਉਡੀਕ ਸਮਾਪਤ ਕਰੋ।

## ਪੌਪ-ਅਪ ਅਤੇ ਨਤੀਜਿਆਂ ਦਾ ਪ੍ਰਬੰਧਨ

- `boxDialog(render, cls, dom?)` `[result, close]` ਵਾਪਸ ਕਰਦਾ ਹੈ। `done(value)` ਕਾਲ ਕਰਨ ਨਾਲ ਕਾਰਵਾਈ ਪੂਰੀ ਹੁੰਦੀ ਹੈ ਅਤੇ ਵਪਾਰਕ ਨਤੀਜਾ ਵਾਪਸ ਕੀਤਾ ਜਾਂਦਾ ਹੈ; `close()` ਕਾਲ ਕਰਕੇ ਬੰਦ ਕਰਨ 'ਤੇ `await result` ਤੋਂ `false` ਮਿਲਦਾ ਹੈ।
- `boxScope(dialog)` `[open, dismiss]` ਵਾਪਸ ਕਰਦਾ ਹੈ। `await open(...args)` ਨਾਲ ਨਤੀਜੇ ਦੀ ਉਡੀਕ ਕਰੋ। ਸੰਬੰਧਿਤ ਪੰਨਾ ਅਨ-ਇੰਸਟਾਲ ਹੋਣ 'ਤੇ `dismiss()` ਕਾਲ ਕਰਨ ਨਾਲ ਕੇਵਲ ਉਸੇ ਪੰਨੇ ਵੱਲੋਂ ਖੋਲ੍ਹੇ ਗਏ ਪੌਪ-ਅਪ ਬੰਦ ਹੁੰਦੇ ਹਨ, ਜਦਕਿ ਪਹਿਲਾਂ ਜਮ੍ਹਾਂ ਕੀਤੀਆਂ ਵਪਾਰਕ ਕਾਰਵਾਈਆਂ ਚੱਲਦੀਆਂ ਰਹਿੰਦੀਆਂ ਹਨ।

## ਬੰਦ ਹੋਣ 'ਤੇ ਆਪ ਕਾਬੂ ਪਾਓ

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'ਸੰਦੇਸ਼ ਸਮੱਗਰੀ')
  $add(card, title)
  return () => {}
})
```

## ਪੈਰਾਮੀਟਰਾਂ ਦਾ ਵੇਰਵਾ

- ਡਿਫਾਲਟ ਐਕਸਪੋਰਟ `Box(render, dom?, cls?, onClose?, closable?)` ਹੱਥੀਂ ਬੰਦ ਕਰਨ ਵਾਲਾ ਫੰਕਸ਼ਨ `close()` ਵਾਪਸ ਕਰਦਾ ਹੈ।
- `render(card, boxClose)`：ਪੌਪ-ਅੱਪ ਸਮੱਗਰੀ ਨੂੰ ਮਾਊਂਟ ਕਰਦਾ ਹੈ ਅਤੇ ਸਫ਼ਾਈ ਕਲੋਜ਼ਰ ਵਾਪਸ ਕਰ ਸਕਦਾ ਹੈ
- `dom`：ਮਾਊਂਟ ਕਰਨ ਲਈ ਟਾਰਗੇਟ ਕੰਟੇਨਰ, ਡਿਫਾਲਟ ਤੌਰ 'ਤੇ `$root()` ਦੀ ਵਰਤੋਂ ਕਰਦਾ ਹੈ
- `cls`：ਰੂਟ ਨੋਡ `.Box` ਨਾਲ ਜੋੜੀਆਂ ਜਾਣ ਵਾਲੀਆਂ ਵਾਧੂ ਕਲਾਸਾਂ (ਜਿਵੇਂ `Wide` ਚੌੜਾ ਪੌਪ-ਅੱਪ)
- `onClose`：ਪੌਪ-ਅੱਪ ਬੰਦ ਹੋਣ ਤੋਂ ਬਾਅਦ ਸੂਚਨਾ ਕਾਲਬੈਕ
- `closable`: ਕੀ ਮਾਸਕ, ਬੰਦ ਕਰਨ ਵਾਲਾ ਬਟਨ ਅਤੇ `Esc` ਰਾਹੀਂ ਬੰਦ ਕਰਨ ਦੀ ਆਗਿਆ ਹੈ, ਡਿਫਾਲਟ `true`
