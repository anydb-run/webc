# سۈزۈك لەيلىمە چوققىغا چاپلىشىدىغان يولباشلاش بالدىقى

سۈزۈك، گىرۋەكسىز قوش تەرەپلىك ئۇيۇنلۇق يېتەكچى بالداق بولۇپ، `Lg` ئورۇنلاشتۇرۇش بەلگىلىرى `--w-max` ۋە `--pad-x` نى ئورتاق ئىشلىتىپ تۆۋەندىكى مەزمۇن بىلەن سول-ئوڭ تەڭلىنىدۇ؛ سىيرىلما قاپتا تۆۋەنگە سىيرىلغاندا ئاپتوماتىك يىغىلىپ، يۇقىرىغا سىيرىلغاندا لەيلەپ چىقىشنى قوللايدۇ، شۇنداقلا `rx.hook(true)` غا ئاساسلانغان `[onNav, navEmit]` نى ئېكسپورت قىلىپ، پۈتۈن بەتتە `--nav-top` قاتارلىق سىرتقى ھالەتلەرنى باغلىشىشقا تەمىنلەيدۇ.

## ئىشلىتىش ئۈلگىسى

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## پارامېتىرلار ۋە ئېكسپورتلار

- سۈكۈتتىكى ئېكسپورت `Nav(dom, scroll_view, onState)`：سول-ئوڭ ئۇيۇنلارنى ئېسىپ، سىيرىلىشتىكى كۆرۈنۈش-يوشۇرۇلۇشنى كۆزىتىشنى ئورنىتىدۇ، `[left, right, unmount]` نى قايتۇرىدۇ
- ناملىق ئېكسپورتلار `navBind(root, scroll_view, onState)`، `onNav(fn)`، `navEmit(hide, floated)`：مەۋجۇت يېتەكچى تۈگۈنىنى باغلاپ، كۆرۈنۈش-يوشۇرۇلۇش ھالەت ئۇقتۇرۇشىنى ئورتاق ئىشلىتىدۇ
