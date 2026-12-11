# NavMenu — responsiv yuqori navigatsiya menyusi

Stol kompyuterida shisha kapsula shaklidagi navigatsiya havolalari gorizontal ko‘rsatiladi (hozir faol bo‘lgan element ikki chiziqli konturli yorqin belgilanishga ega — `.A`). Ko‘rish maydoni kengligi `<= 700px` bo‘lsa, u avtomatik ravishda dumaloq hamburger tugmasiga qisqaradi; tugmani bosganda `ui/Side` yon shkafuli navigatsiyasi ochiladi. Shuningdek, u progressiv gidratatsiya orqali statik ishlov berilgan HTML `<a>` havolalari ro‘yxatini ham qo‘llab-quvvatlaydi.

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

- Stol kompyuteridagi `.NavList > .NavLink` va mobil shkafuldagi `.NavDrawer > .NavLink` bir xil holatdan foydalanadi
- Faol holatdagi `.A` shisha simulyatsiyasi va `3px double` ikki chiziqli chegarasi uslubiga ega
- SSG orqali oldindan ishlab chiqarilgan bevosita chiqarishni va veb-mijoz tomonida ishlov berishni qo‘llab-quvvatlaydi
