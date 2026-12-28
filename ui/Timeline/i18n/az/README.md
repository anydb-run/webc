# İllər üzrə qruplaşdırılmış tarix kartları zaman xətti naviqasiyası

Bloq yazıları siyahısı və versiya jurnalları üçün illərə görə qruplaşdırılmış tarix kartları siyahısı; masaüstündə yapışqan yan paneldir, dar ekranlarda (`<= 860px`) isə səhifə enində adi siyahıya çevrilir; CSR renderinqini və SSG statik hidratasiyasını dəstəkləyir.

## Birləşdirmə əsas məqamları

Zaman xətti məlumat mənbəyi kimi qruplaşdırılmış siyahıdan istifadə edir. `onPick(href, name)` ötürüldükdən sonra keçidi tətbiq idarə edir. `init(title, group_li)` başlığı, il qruplarını və ümumi sayı sinxron şəkildə yeniləyir. `setActive(indexOrHref)` yalnız cari elementi yeniləyir. Statik səhifələr yalnız nişan filtrini öz üzərinə götürmək üçün `timelineHydrate(root)` çağırmalıdır.

## İstifadə nümunəsi

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blog', [
  ['2026', [['Mühərrik buraxılışı', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Tədricli hidratasiya edilmiş statik DOM (etiket açılan filtrinin quraşdırılması)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametrlər və ixraclar

- `Timeline(dom, onPick = null, extraRender = null)` `[init, setActive, unmount]` qaytarır.
- `init(title, group_li)` başlığı, qrupları və sayı yeniləyir. Hər bir qrup `[il, məqalələr siyahısı]`, hər bir məqalə isə `[başlıq, tarix, keçid, seçilib, ISO tarix]` formatındadır; keçid standart olaraq boş sətir, seçilib standart olaraq false, ISO tarix buraxıldıqda isə göstərilən tarix mətnindən istifadə olunur.
- `setActive(indexOrHref)` sıfırdan başlayan indeksə və ya keçid ünvanına əsasən cari elementi yeniləyir. `onPick(href, name)` ötürüldükdə karta klik zamanı brauzerin standart keçidi bloklanır və geri çağırma icra olunur; geri çağırma qayıtdıqdan sonra naviqasiyaya tətbiq qərar verir.
- `extraRender(act)` ilk quraşdırma zamanı əməliyyat sahəsinin düyününü qəbul edir, düymələr və ya komponentlər əlavə edə və təmizləmə funksiyası qaytara bilər.
- Adlandırılmış ixrac `timelineHydrate(root)`: SSR vasitəsilə birbaşa çıxarılan `.TagFilter` açılan siyahısını `ui/TagFilter` üçün hidratasiya edir, kartların `data-tag` atributuna əsaslanaraq uyğun gəlməyən kartları və boş illəri gizlədir və sökmə funksiyası qaytarır.
