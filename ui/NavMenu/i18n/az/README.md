# NavMenu responsiv yuxarı naviqasiya menyusu

Masaüstündə bir-birindən asılı olmayan şüşə kapsul formasında üfüqi naviqasiya keçidləri göstərilir (`Btn`-in `.BtnP` sinfi təkrar istifadə olunur, sağdakı `.BtnC` ilə eyni hündürlük və texsturda olur, aktiv element `.A` içəri çöküntülü kölgə ilə işarələnir). Görünüş sahəsinin eni `<= 700px` olduqda avtomatik dairəvi hamburger düyməsinə yığılır; ilk klik zamanı `ui/Side` yan çəkmə naviqasiyası tələbə uyğun yüklənir. Həmçinin tədrici hidratasiya ilə statik render edilmiş HTML `<a>` keçid siyahısını dəstəkləyir.

## Inteqrasiya qaydaları

`NavMenu(dom, pop_dom?, onPick?)` funksiyasını çağıraraq komponenti bağlayın; nəticədə `[init, setActive, unmount]` qaytarılır. `init(items, active?)` ilə keçidləri və aktiv səhifəni eyni anda təyin edin; hər element üçün yalnız `[label, href]` tələb olunur. Aktiv səhifə kimi keçid ünvanı və ya 0-dan başlayan indeks ötürmək olar; göstərilmədikdə əvvəlki seçim qəbul edilir. Aktiv səhifəni ayrıca dəyişdirmək üçün `setActive(key)` işlədin.

Masaüstü naviqasiyası və mobil çəkmə eyni seçili `onPick(href, index, label)` funksiyasından istifadə edir; onun qaytarıma dəyəri yoxdur. Geri çağırma ötürüldükdən sonra yönləndirməni tətbiq idarə edir. Statik naviqasiya üçün `navMenuHydrate` funksiyası mövcud keçidləri bağlayır; sökülmə zamanı qaytarılan təmizləmə funksiyası çağırılır.

## İstifadə

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Müştəri tərəfində render
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Ana səhifə', '/zh/'],
  ['Sənədlər', '/zh/doc/dev'],
  ['Komponentlər', '/zh/ui/']
], '/zh/')

// SSG statik HTML-in tədricən hidratasiyası (SEO üçün birbaşa çıxış <a> etiketləri saxlanılır)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Xüsusiyyətlər

- Masaüstündəki `.NavList > .NavLink.BtnP` ilə mobil çəkmə panelindəki `.NavDrawer > .NavLink` eyni vəziyyətdən istifadə edir.
- Masaüstündə keçidlərin üslubu tamamilə `.BtnP` sinfindən gəlir; əlavə çərçivə yoxdur, sol kənar səhifə məzmunu olan `.PageW` ilə eyni xətt üzərindədir və kompensasiya üçün mənfi kənar boşluğa ehtiyac yoxdur.
- SSG ilə əvvəlcədən render edilmiş birbaşa çıxışı və veb müştəri tərəfində renderi dəstəkləyir

## Parametrlər və ixraclar

- Standart ixrac `NavMenu(dom, pop_dom = null, onPick = null)` funksiyasıdır; nəticədə `[init, setActive, unmount]` qaytarılır. `pop_dom` mobil çəkmənin bağlanacağı konteynerdir; göstərilmədikdə menyunun kök elementi qəbul edilir.
- `init(items, active = əvvəlki seçim)` keçid siyahısını və aktiv elementi təyin edir. Hər element `[label, href]` formatındadır; `active` kimi keçid ünvanı və ya sıfırdan başlayan indeks ötürmək olar.
- `setActive(indexOrHref)` aktiv elementi yeniləyir və mobil çəkməni yığır. `onPick(href, index, label)` masaüstündə və ya çəkmədə klik zamanı işə düşür; bu çağırışdan əvvəl aktiv element artıq yenilənir və standart yönləndirmə əngəllənir.
- Adlandırılmış ixrac `navMenuHydrate(root, pop_dom = $root(), onPick = null)`: əvvəlcədən render edilmiş `.NavMenu` komponentini idarəyə götürür; `pop_dom` üçün standart olaraq səhifənin kök elementi qəbul edilir və sökülmə funksiyası qaytarılır. Düymə və ya siyahı mövcud olmadıqda boş əməliyyat funksiyası qaytarılır.
