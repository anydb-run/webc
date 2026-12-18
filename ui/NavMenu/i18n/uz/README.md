# NavMenu — responsiv yuqori navigatsiya menyusi

Desktopda oʻzaro mustaqil shisha kapsula koʻrinishidagi navigatsiya havolalari gorizontal joylashtiriladi (`Btn` ning `.BtnP` klassi qayta ishlatiladi, oʻng tomondagi `.BtnC` bilan bir xil balandlik va materialga ega; joriy element `.A` orqali ichki botiq soyasi bilan belgilanadi). Ekranni kengligi `<= 700px` boʻlsa, avtomatik ravishda dumaloq gamburger tugmasiga yigʻiladi; bosilganda `ui/Side` yon yanchma navigatsiya ochiladi. Bir vaqtning oʻzida asta-sekin gidratsiya qilingan statik renderlashga asoslangan HTML `<a>` havolalar roʻyxatini ham qoʻllab-quvvatlaydi.

## Qo‘llash

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Mijoz tomonda ishlov berish
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Bosh sahifa', '/zh/', true],
    ['Hujjatlar', '/zh/doc/dev', false],
    ['Komponentlar', '/zh/ui/', false]
  ],
  document.body
)

// SSG statik HTML’ni progressiv gidratatsiya orqali ishlov berish (SEO uchun bevosita chiqariladigan <a> belgilarini saqlash)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Xususiyatlar

- Desktopdagi `.NavList > .NavLink.BtnP` va mobil yanchmadagi `.NavDrawer > .NavLink` bir xil holatni qoʻllaydi
- Desktopdagi havola uslubi toʻliq `.BtnP` dan olinadi; qoʻshimcha tashqi ramka yoʻq, chap chekka sahifa mazmunining `.PageW` chizigʻi bilan bir chiziqda joylashadi, shuning uchun manfiy tashqi margin bilan kompensatsiya talab etilmaydi
- SSG orqali oldindan ishlab chiqarilgan bevosita chiqarishni va veb-mijoz tomonida ishlov berishni qo‘llab-quvvatlaydi
