# NavMenu responsiv yuxarı naviqasiya menyusu

Masaüstündə bir-birindən asılı olmayan şüşə kapsul tipli üfüqi naviqasiya keçidləri göstərilir (`Btn` komponentinin `.BtnP` sinfi təkrar istifadə olunur, sağ tərəfdəki `.BtnC` ilə eyni hündürlüyə və vizual keyfiyyətə malikdir, hazırda seçilmiş `.A` elementi içəriyə çökmüş kölgə ilə işarələnir). Ekran eni `<= 700px` olduqda keçidlər avtomatik olaraq dairəvi hamburger düyməsinə yığılır; düyməyə kliklədikdə `ui/Side` yan çəkmə naviqasiya paneli açılır. Sistem həmçinin tədricən hidratasiya olunan statik renderli HTML `<a>` keçidləri siyahısını dəstəkləyir.

## İstifadə

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Müştəri tərəfində render
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Ana səhifə', '/zh/', true],
    ['Sənədlər', '/zh/doc/dev', false],
    ['Komponentlər', '/zh/ui/', false]
  ],
  document.body
)

// SSG statik HTML-in tədricən hidratasiyası (SEO üçün birbaşa çıxış <a> etiketləri saxlanılır)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Xüsusiyyətlər

- Masaüstündəki `.NavList > .NavLink.BtnP` ilə mobil çəkmə panelindəki `.NavDrawer > .NavLink` eyni vəziyyətdən istifadə edir.
- Masaüstündə keçidlərin üslubu tamamilə `.BtnP` sinfindən gəlir; əlavə çərçivə yoxdur, sol kənar səhifə məzmunu olan `.PageW` ilə eyni xətt üzərindədir və kompensasiya üçün mənfi kənar boşluğa ehtiyac yoxdur.
- SSG ilə əvvəlcədən render edilmiş birbaşa çıxışı və veb müştəri tərəfində renderi dəstəkləyir
