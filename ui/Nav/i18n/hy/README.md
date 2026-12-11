# Թափանցիկ լողացող առաստաղային նավիգացիոն ձող

Թափանցիկ, առանց եզրագծի երկկողմ սլոթներով նավիգացիոն տող, որը կիսում է `Lg` դասավորության `--w-max` և `--pad-x` տոկենները և ձախ-աջ հավասարեցվում է ներքևի բովանդակությանը, աջակցում է ոլորման տարայի հետ ներքև սահելիս ավտոմատ ծալվելուն և վերև սահելիս ցայտելուն, և արտահանում է `rx.hook(true)`-ի վրա հիմնված `[onNav, navEmit]`՝ ամբողջ էջի համատեղ կապի համար `--nav-top` և այլ արտաքին վիճակների հետ։

## Օգտագործման օրինակ

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Պարամետրեր և արտահանում

- Լռելյայն արտահանում՝ `Nav(dom, scroll_view, onState)`. տեղադրում է ձախ և աջ սլոթները և սքրոլի ցուցադրման/թաքցման լսիչը, վերադարձնում է `[left, right, unmount]`
- Անվանված արտահանումներ՝ `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`. կապում են գոյություն ունեցող նավիգացիոն հանգույցները և կիսում ցուցադրման/թաքցման վիճակի ծանուցումը
