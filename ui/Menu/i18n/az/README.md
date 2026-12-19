# Tavana yapışan mat yan panel naviqasiya menyusu

Kənar kölgəsi olmayan, hamar maye şüşəli tavan və yan naviqasiya paneli; `var(--nav-top, 68px)` vasitəsilə yuxarı naviqasiya paneli ilə birlikdə hamar şəkildə gizlədilir/görünür, mövqeləndirilməsini tənzimləyir və görünən sahənin hündürlüyünü məhdudlaşdırır. Daxili başlıq ayırıcı xətti, çoxsəviyyəli daxilolma (`.L3`) və cari vəziyyəti göstərən sol tərəfdəki mavi işarə çubuğu var; CSR dinamik renderinqini və SSG tədricən hidratasiyasını dəstəkləyir.

## Birləşdirmənin əsas nöqtələri

Linklərin yerli davranışını qorumaq üçün `[label, href, active, level]` siyahısını ötürmək kifayətdir. Sayt daxilində naviqasiya tələb olunursa, `onPick(href, index, label)` ötürün; seçilmiş element əvvəlcə yenilənəcək. Mövcud statik menyulardan `menuHydrate` vasitəsilə birbaşa istifadə edilə bilər. Unload zamanı müvafiq təmizləmə funksiyasını çağırın.

## İstifadə nümunəsi

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Sənədlər', [
  ['Tez başlanğıc', '#start', true],
  ['Kataloq strukturu', '#tree', false, 3]
])

// Tədricən hidratasiya olunan statik render DOM-u
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametrlər və ixrac

- `Menu(dom, onPick = null, cls = '')` yan paneli quraşdırır və `{ root, init, setActive, unmount }` qaytarır. `cls` kök elementin sinif adlarına əlavə olunur.
- `init(title, item_li)` başlığı və link siyahısını sinxron şəkildə yeniləyir. Hər bir element `[label, href, active?, level?]` formatındadır; `level` 2-dən böyük olduqda `.L3` kimi içmə sinifləri istifadə olunur, göstərilmədikdə isə birinci səviyyəli element kimi emal edilir. Başlıq boş sətir olduqda başlıq paneli gizlədilir.
- `setActive(indexOrHref)` sıfırdan başlayan indeksə və ya link ünvanına əsasən cari elementi yeniləyir və görünən mövqeyə sürüşdürür.
- `onPick(href, index, label)` ötürüldükdən sonra linkə klikləməzdən əvvəl cari element yenilənir, yerli keçid bloklanır və geri çağırma icra olunur; geri çağırma tamamlandıqdan sonra naviqasiyaya tətbiq qərar verir.
- Adlandırılmış ixrac `menuHydrate(root, onPick = null)`: əvvəlcədən render edilmiş `.Menu` elementini birbaşa idarə edir və `[setActive, unmount]` qaytarır. Elementdə `.MenuList` olmadıqda boş əməliyyat funksiyası qaytarılır.
