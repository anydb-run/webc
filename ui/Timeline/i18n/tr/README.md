# Yıl bazlı tarih kartı zaman çizelgesi navigasyonu

Blog yazısı listeleri ve sürüm kayıtları için ekrana sabitlenen yıl bazlı zaman çizelgesi navigasyonu. Masaüstünde dış gölgesiz likit cam kartlar ve `3px double` seçili çerçeve ile görüntülenir. Mobil cihazlarda (`<= 860px`) otomatik olarak yatay kayan ray şeklini alır ve `Side` tam arşiv çekmecesiyle birlikte çalışır. CSR işleme ve SSG statik hidratasyonu destekler.

## Kullanım örneği

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Motor sürümü', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Aşamalı hidratasyonlu statik DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Parametreler ve dışa aktarımlar

- Varsayılan dışa aktarım `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: `{ setGroups, setActive, setTitle, unmount }` döndürür
- İsimli dışa aktarım `timelineHydrate(root, pop_dom, onPick)`: Mobil cihazlarda vurgulanan kartı ortalar ve tetikleyici düğmeye arşiv çekmecesini bağlar; kaldırma işlevi döndürür
