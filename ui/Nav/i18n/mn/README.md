# Тунгалаг хөвөгч дээгүүр бэхлэгдэх навигацийн самбар

Тунгалаг, хүрээгүй, хоёр талын слоттой навигацийн мөр нь доорх агуулгатай зүүн, баруун талаараа зэрэгцэхийн тулд `Lg` бүтцийн `--w-max`, `--pad-x` токенуудыг хамтран ашигладаг. Гүйлгэх савыг доош гүйлгэхэд автоматаар нуугдаж, дээш гүйлгэхэд хөвөн гарч ирэх боломжтой бөгөөд `rx.hook(true)`-д суурилсан `[onNav, navEmit]`-ийг экспортолсноор бүх хуудсаар дамжин `--nav-top` зэрэг гадаад төлөвүүдийг уялдуулах боломж олгодог.

## Хэрэглээний жишээ

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Параметрүүд болон экспортууд

- Үндсэн экспорт `Nav(dom, scroll_view, onState)`: зүүн, баруун слотуудыг суулгаж, гүйлгэхэд харагдах, нуугдах төлөвийг сонсох сонсогчийг холбоно; `[left, right, unmount]` буцаана
- Нэрт экспортууд `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: өмнө нь байгаа навигацийн зангилааг холбож, харагдах, нуугдах төлөвийн мэдэгдлийг хамтран ашиглана
