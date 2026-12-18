# Shaffof suzuvchi shiftaga yopishqoq navigatsiya paneli

Shaffof, chetlarisiz, ikki tomonlama uyali navigatsiya paneli `Lg` joylashuv tokenlari `--w-max` va `--pad-x` ni umumiy ishlatib, quyidagi kontent bilan chap va o‘ngdan tekislanadi; aylantirish konteyneri bilan pastga sürilganda avtomatik yig‘ilib, yuqoriga sürilganda suzib chiqishni qo‘llab-quvvatlaydi hamda butun sahifa bo‘ylab `--nav-top` kabi tashqi holatlarni bog‘lash uchun `rx.hook(true)` asosidagi `[onNav, navEmit]` ni eksport qiladi.

## Ishlatish misoli

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Parametrlar va eksportlar

- Standart eksport `Nav(dom, scroll_view, onState)`: chap va o‘ng uyalarni hamda aylantirishda ko‘rinish-yashirinish kuzatuvini ulaydi, `[left, right, unmount]` ni qaytaradi
- Nomlangan eksportlar `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: mavjud navigatsiya tugunini bog‘laydi va ko‘rinish-yashirinish holati bildirishnomalarini umumiy ishlatadi
