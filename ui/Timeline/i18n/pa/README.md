# ਸਾਲ-ਅਨੁਸਾਰ ਵਿਭਾਜਿਤ ਤਾਰੀਖ਼ ਕਾਰਡਾਂ ਵਾਲੀ ਟਾਈਮਲਾਈਨ ਨੈਵੀਗੇਸ਼ਨ

ਬਲੌਗ ਲੇਖਾਂ ਦੀ ਸੂਚੀ ਅਤੇ ਵਰਜ਼ਨ ਲੌਗਾਂ ਲਈ ਸਕ੍ਰੋਲ ਕਰਨ ’ਤੇ ਸਿਰੇ ’ਤੇ ਚਿਪਕੀ ਰਹਿਣ ਵਾਲੀ ਸਾਲ-ਆਧਾਰਿਤ ਟਾਈਮਲਾਈਨ ਨੈਵੀਗੇਸ਼ਨ; ਡੈਸਕਟਾਪ ’ਤੇ ਬਿਨਾਂ ਬਾਹਰੀ ਸ਼ੈਡੋ ਵਾਲੇ ਲਿਕਵਿਡ-ਗਲਾਸ ਕਾਰਡਾਂ ਅਤੇ `3px double` ਚੋਣ-ਫਰੇਮ ਵਿੱਚ ਦਿਖਾਈ ਦਿੰਦੀ ਹੈ, ਮੋਬਾਈਲ ’ਤੇ (`<= 860px`) ਆਪਣੇ ਆਪ ਅਨੁਦਿਸ਼ੀ ਚਿਪਕਣ ਵਾਲੀ ਸਲਾਈਡ ਰੇਲ ਵਿੱਚ ਸੰਕੁਚਿਤ ਹੋ ਜਾਂਦੀ ਹੈ ਅਤੇ `Side` ਪੂਰੀ ਆਰਕਾਈਵ ਡਰਾਅਰ ਨਾਲ ਜੁੜਦੀ ਹੈ, CSR ਰੈਂਡਰਿੰਗ ਅਤੇ SSG ਸਟੈਟਿਕ ਹਾਈਡ੍ਰੇਸ਼ਨ ਦਾ ਸਮਰਥਨ ਕਰਦੀ ਹੈ।

## ਵਰਤੋਂ ਦੀ ਉਦਾਹਰਨ

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'ਬਲੌਗ',
  [['2026', [['ਇੰਜਨ ਰਿਲੀਜ਼', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// ਪੜਾਅਵਾਰ ਹਾਈਡ੍ਰੇਸ਼ਨ ਵਾਲਾ ਸਟੈਟਿਕ DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## ਪੈਰਾਮੀਟਰ ਅਤੇ ਐਕਸਪੋਰਟ

- ਡਿਫਾਲਟ ਐਕਸਪੋਰਟ `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`：`{ setGroups, setActive, setTitle, unmount }` ਵਾਪਸ ਕਰਦਾ ਹੈ
- ਨਾਮਿਤ ਐਕਸਪੋਰਟ `timelineHydrate(root, pop_dom, onPick)`：ਮੋਬਾਈਲ ’ਤੇ ਹਾਈਲਾਈਟ ਕੀਤੇ ਕਾਰਡ ਨੂੰ ਕੇਂਦਰ ਵਿੱਚ ਦਿਖਾਉਂਦਾ ਹੈ ਅਤੇ ਟ੍ਰਿਗਰ ਬਟਨ ਨਾਲ ਆਰਕਾਈਵ ਡਰਾਅਰ ਜੋੜਦਾ ਹੈ, ਅਨਮਾਊਂਟ ਫੰਕਸ਼ਨ ਵਾਪਸ ਕਰਦਾ ਹੈ
