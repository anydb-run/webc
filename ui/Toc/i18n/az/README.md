# Məqalə məzmunu üzrə navigasiya

`Menu` və `scrollSpy` kombinasiyasına əsaslanan sağ tərəfdə üzən məzmun komponenti. Məqalə konteynerindən `id` atributu olan başlıqları avtomatik skan etməyi, sürüşdürmə ilə sinxron işıqlandırmanı və SSG statik məzmununun birbaşa hidratasiyasını dəstəkləyir.

## İstifadə nümunəsi

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR avtomatik skanlama və render
const [setSource, setTitle, unmount] = Toc(aside, 'Mündəricat', spyScan(article_el))

// SSG statik hidratasiya
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametrlər və ixraclar

- Standart ixrac `Toc(dom, title, src, scroll_view = window, offset = 110)` funksiyası: `src` sabit şəkildə `[[id, label, level, el?], ...]` massividir, `spyScan` çıxışı ilə eynidir, qaytarılan dəyər `[setSource, setTitle, unmount]` olur; konteynerdən skan etmək lazımdırsa əvvəlcə `spyScan(container)` çağırılmalıdır.
- Adlandırılmış ixrac `tocHydrate(root, scroll_view = window, offset = 110)` funksiyasıdır: statik render edilmiş `.Menu.Toc` düyününü idarə edir və sürüşdürmə zamanı işıqlandırmanı bağlayır; silinmə funksiyası qaytarır.
