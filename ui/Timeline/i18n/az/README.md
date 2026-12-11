# İllər üzrə qruplaşdırılmış tarix kartları zaman xətti naviqasiyası

Bloq yazıları siyahısı və versiya jurnalları üçün ekrana yapışan illər üzrə zaman xətti naviqasiyası. Masaüstündə kənar kölgəsiz maye şüşə kartlar və `3px double` seçilmə çərçivəsi ilə təqdim olunur; mobil cihazlarda (`<= 860px`) avtomatik yan-yana yapışan sürüşmə relsə yığılır və `Side` tam arxiv çəkicəsi ilə bərabər işləyir. CSR renderinqini və SSG statik hidratasiyasını dəstəkləyir.

## İstifadə nümunəsi

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Bloq',
  [['2026', [['Mühərrik buraxılışı', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Tədrici hidratasiya olunan statik DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Parametrlər və ixraclar

- Standart ixrac `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: `{ setGroups, setActive, setTitle, unmount }` qaytarır
- Adlandırılmış ixrac `timelineHydrate(root, pop_dom, onPick)`: mobil cihazda seçilmiş kartı ortalaşdırır və arxiv çəkicəsini tetikleyici düyməyə bağlayır, ayrıca sökmə funksiyasını qaytarır
