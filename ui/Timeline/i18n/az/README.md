# İllər üzrə qruplaşdırılmış tarix kartları zaman xətti naviqasiyası

Bloq yazıları siyahısı və versiya jurnalları üçün illərə görə qruplaşdırılmış tarix kartları siyahısı; masaüstündə yapışqan yan paneldir, dar ekranlarda (`<= 860px`) isə səhifə enində adi siyahıya çevrilir; CSR renderinqini və SSG statik hidratasiyasını dəstəkləyir.

## İstifadə nümunəsi

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Bloq',
  [['2026', [['Mühərrik buraxılışı', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Tədricli hidratasiya edilmiş statik DOM (etiket açılan filtrinin quraşdırılması)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametrlər və ixraclar

- Varsayılan ixrac `Timeline(dom, title, group_li, onPick, extraRender)`: `{ setGroups, setActive, setTitle, unmount }` qaytarır.
- Adlandırılmış ixrac `timelineHydrate(root)`: SSR ilə birbaşa çıxarılan `.TagFilter` açılan menyusunu `ui/TagFilter` üçün hidratasiya edir, kartların `data-tag` əsasında uyğun gəlməyən kartları və boş illəri gizlədir, silinmə funksiyasını qaytarır.
