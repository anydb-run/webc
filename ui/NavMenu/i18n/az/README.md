# NavMenu responsiv yuxarı naviqasiya menyusu

Masaüstündə şüşə kapsul tipli naviqasiya keçidləri üfüqi şəkildə göstərilir (aktiv element `.A` ilə iki xəttli çərçivəli vurğuya malikdir); ekran eni `<= 700px` olduqda avtomatik dairəvi hamburger düyməsinə yığılır, klikləndikdə `ui/Side` yan çəkmə naviqasiyası açılır. Həmçinin tədricən hidratasiya olunan statik renderli HTML `<a>` keçidlər siyahısını dəstəkləyir.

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

- Masaüstündəki `.NavList > .NavLink` ilə mobil çəkmədəki `.NavDrawer > .NavLink` eyni vəziyyəti paylaşır
- Aktiv `.A` vəziyyəti şüşə materializmi və `3px double` ikiqat çərçivə effekti istifadə edir
- SSG ilə əvvəlcədən render edilmiş birbaşa çıxışı və veb müştəri tərəfində renderi dəstəkləyir
