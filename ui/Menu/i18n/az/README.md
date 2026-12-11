# Tavana yapışan mat yan panel naviqasiya menyusu

Kənar kölgəsi olmayan, hamar maye şüşəli tavan və yan naviqasiya paneli; `var(--nav-top, 68px)` vasitəsilə yuxarı naviqasiya paneli ilə birlikdə hamar şəkildə gizlədilir/görünür, mövqeləndirilməsini tənzimləyir və görünən sahənin hündürlüyünü məhdudlaşdırır. Daxili başlıq ayırıcı xətti, çoxsəviyyəli daxilolma (`.L3`) və cari vəziyyəti göstərən sol tərəfdəki mavi işarə çubuğu var; CSR dinamik renderinqini və SSG tədricən hidratasiyasını dəstəkləyir.

## İstifadə nümunəsi

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Sənədlər',
  [
    ['Tez başlanğıc', '#start', true],
    ['Kataloq strukturu', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Tədricən hidratasiya olunan statik render DOM-u
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametrlər və ixrac

- Standart ixrac `Menu(dom, title, item_li, onPick)`: element `[label, href, active, level]` formatındadır; `{ setItems, setActive, setTitle, unmount }` qaytarır.
- Adlandırılmış ixrac `menuHydrate(root, onPick)`: əvvəlcədən render edilmiş `.Menu` düyününü birbaşa idarə edir və `[setActive, unmount]` qaytarır.
