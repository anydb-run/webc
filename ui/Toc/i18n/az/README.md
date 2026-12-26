# Məqalə məzmunu üzrə navigasiya

`Menu` və `scrollSpy` kombinasiyasına əsaslanan sağ tərəfdə üzən məzmun komponenti. Məqalə konteynerindən `id` atributu olan başlıqları avtomatik skan etməyi, sürüşdürmə ilə sinxron işıqlandırmanı və SSG statik məzmununun birbaşa hidratasiyasını dəstəkləyir.

## Giriş nöqtələri

Əvvəlcə əsas mətni qoşun, sonra `spyScan(article)` nəticəsini kataloqa ötürün. Məqaləni dəyişdikdən sonra `init(title, src)` çağırın, komponent köhnə sürüşmə izləyicisini əvəz edəcək. Xüsusi sürüşmə konteynerindən istifadə edərkən həmin konteyneri kataloqa ötürün. Söndürmə zamanı `unmount()` çağırın.

## İstifadə nümunəsi

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR avtomatik skanlama və render
const [init, unmount] = Toc(aside)
init('Kataloq', spyScan(article_el))

// SSG statik hidratasiya
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametrlər və ixraclar

- `Toc(dom, scroll_view = window, offset = 110)` `[init, unmount]` qaytarır.
- `init(title, src)` başlığı və kataloqu sinxron yeniləyir. `src` `[[id, label, level, el?], ...]` massividir və `spyScan` çıxışı ilə eynidir.
- Adlandırılmış ixrac `tocHydrate(root, scroll_view = window, offset = 110)` funksiyasıdır: statik render edilmiş `.Menu.Toc` düyününü idarə edir və sürüşdürmə zamanı işıqlandırmanı bağlayır; silinmə funksiyası qaytarır.
