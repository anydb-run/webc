# نەوارەی ڕێنیشاندەری سەربانەیی هەڵواسراوی ڕوون

شریتی ناڤیگەی دوولایە سلووک بێ چوارچێوە و شەفاف، توکنی ڕێکخستنی `Lg` لەگەڵ `--w-max` و `--pad-x` هاوبەش دەکات و لەگەڵ ناوەڕۆکی خوارەوە بە چەپ و ڕاست هاوتا دەبێت، پشتگیری دەکات کە لەگەڵ کۆنتێنەری سکرۆڵکردن بە خوارەوە خلیسکاندن بە خۆکاری بپۆشرێتەوە و بە سەرەوە خلیسکاندن دەرکەوێت، و `[onNav, navEmit]` کە لەسەر بنەمای `rx.hook(true)` دروستکراوە هەناردە دەکات بۆ ئەوەی لەگەڵ هەموو پەڕەکە `--nav-top` و دۆخە دەرەکییەکانی دیکە بە یەکبگرێت.

## نموونەی بەکارهێنان

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## پارامێتەر و هەناردە

- هەناردەی بنەڕەتی `Nav(dom, scroll_view, onState)`: سڵاتی چەپ و ڕاست جێگیر دەکات و گوێگرتن بۆ پیشاندان/شاردنەوە لە کاتی ڕۆڵکردن، `[left, right, unmount]` دەگەڕێنێتەوە
- هەناردەی بەناو `navBind(root, scroll_view, onState)`، `onNav(fn)`، `navEmit(hide, floated)`: گرێدانی گرێی ڕێنیشاندەری هەبوو و هاوبەشکردنی ئاگادارکردنەوەی دۆخی پیشاندان/شاردنەوە
