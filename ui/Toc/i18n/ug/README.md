# ماقالە كاتالوگ نەۋىگاتسىيەسى

`Menu` بىلەن `scrollSpy` نى بىرلەشتۈرۈپ ياسالغان ئوڭ تەرەپتە يۈزۈۋاتقان كاتالوگ كومپونېنتى بولۇپ، ماقالە قۇتىسىدىن `id` سى بار ماۋزۇلارنى ئاپتوماتىك تەكشۈرۈش، سىيرىلغاندا ماسلاشتۇرۇپ يورۇتۇش ۋە SSG تۇراقلىق كاتالوگنى بىۋاسىتە گىدراتسىيە قىلىشنى قوللايدۇ.

## ئىشلىتىش مىسالى

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// CSR ئاپتوماتىك تەكشۈرۈپ نەتىجىلەش
const [setSource, setTitle, unmount] = Toc(aside, 'كاتالوگ', article_el)

// SSG تۇراقلىق گىدراتسىيە
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## پارامېتىرلار ۋە ئېكسپورت

- ئۈنۈملۈك ئېكسپورت `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` قۇتى ئېلېمېنتى ياكى `[[label, id, level], ...]` شەكلىنى قوللايدۇ، قايتۇرۇلۇشى `[setSource, setTitle, unmount]`
- ئاتلىق ئېكسپورت `tocHydrate(root, scroll_view = window, offset = 110)`: تۇراقلىق نەتىجىلەنگەن `.Menu.Toc` تۈگۈنلىرىنى باشقۇرۇپ سىيرىلغاندا يورۇتۇشنى باغلايدۇ، ئۇلىنىشنى توختىتىش فۇنكسىيەسىنى قايتۇرىدۇ
