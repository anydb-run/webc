# Yıl bazlı tarih kartı zaman çizelgesi navigasyonu

Blog yazısı listeleri ve sürüm günlükleri için yıl bazında gruplanmış tarih kartı listesi; masaüstünde sabitlenmiş yan çubuk olarak görüntülenir, dar ekranlarda (`<= 860px`) sayfa genişliğinde normal bir listeye düşer, CSR işleme ve SSG statik hidrasyonu destekler.

## Kullanım örneği

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Motor sürümü', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Aşamalı hidrasyonlu statik DOM (etiket açılır menü filtrelemesini bağlar)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametreler ve dışa aktarımlar

- Varsayılan olarak `Timeline(dom, title, group_li, onPick, extraRender)` dışa aktarılır: `{ setGroups, setActive, setTitle, unmount }` döndürür
- İsimli olarak `timelineHydrate(root)` dışa aktarılır: SSR ile doğrudan sunulan `.TagFilter` açılır menüsünü `ui/TagFilter` bileşenine hidre eder, kartların `data-tag` değerine göre eşleşmeyen kartları ve boş yılları gizler, ardından kaldırma fonksiyonu döndürür
