# ਸਾਲ-ਅਨੁਸਾਰ ਵਿਭਾਜਿਤ ਤਾਰੀਖ਼ ਕਾਰਡਾਂ ਵਾਲੀ ਟਾਈਮਲਾਈਨ ਨੈਵੀਗੇਸ਼ਨ

ਬਲੌਗ ਲੇਖਾਂ ਦੀ ਸੂਚੀ ਤੇ ਵਰਜ਼ਨ ਲੌਗਾਂ ਲਈ ਸਾਲ-ਅਨੁਸਾਰ ਸਮੂਹੀਤ ਤਾਰੀਖ਼ ਕਾਰਡਾਂ ਦੀ ਸੂਚੀ, ਡੈਸਕਟਾਪ 'ਤੇ ਸਟਿੱਕੀ ਸਾਈਡਬਾਰ, ਸੰਕੀਰਨ ਸਕ੍ਰੀਨਾਂ (`<= 860px`) 'ਤੇ ਪੰਨੇ ਦੀ ਚੌੜਾਈ ਵਾਲੀ ਆਮ ਸੂਚੀ ਵਿੱਚ ਘਟ ਜਾਂਦੀ ਹੈ, CSR ਰੈਂਡਰਿੰਗ ਤੇ SSG ਸਟੈਟਿਕ ਹਾਈਡ੍ਰੇਸ਼ਨ ਦੋਵਾਂ ਦਾ ਸਮਰਥਨ ਹੈ।

## ਵਰਤੋਂ ਦੀ ਉਦਾਹਰਨ

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'ਬਲੌਗ',
  [['2026', [['ਇੰਜਨ ਰਿਲੀਜ਼', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// ਪ੍ਰਗਤੀਸ਼ੀਲ ਹਾਈਡ੍ਰੇਸ਼ਨ ਵਾਲਾ ਸਟੈਟਿਕ DOM (ਟੈਗ ਡਰਾਪਡਾਊਨ ਫਿਲਟਰ ਮਾਊਂਟ ਕਰੋ)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## ਪੈਰਾਮੀਟਰ ਅਤੇ ਐਕਸਪੋਰਟ

- ਡਿਫਾਲਟ ਐਕਸਪੋਰਟ `Timeline(dom, title, group_li, onPick, extraRender)`: `{ setGroups, setActive, setTitle, unmount }` ਵਾਪਸ ਕਰਦਾ ਹੈ
- ਨਾਮਿਤ ਐਕਸਪੋਰਟ `timelineHydrate(root)`: SSR ਤੋਂ ਸਿੱਧਾ ਪ੍ਰਾਪਤ `.TagFilter` ਡਰਾਪਡਾਊਨ ਨੂੰ `ui/TagFilter` ਵਜੋਂ ਹਾਈਡ੍ਰੇਟ ਕਰਦਾ ਹੈ; ਕਾਰਡ ਦੇ `data-tag` ਅਨੁਸਾਰ ਅਸੰਗਤ ਕਾਰਡਾਂ ਤੇ ਖਾਲੀ ਸਾਲਾਂ ਨੂੰ ਲੁਕਾਉਂਦਾ ਹੈ, ਅਨਮਾਊਂਟ ਫੰਕਸ਼ਨ ਵਾਪਸ ਕਰਦਾ ਹੈ
