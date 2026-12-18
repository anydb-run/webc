# ماقالە كاتالوگ نەۋىگاتسىيەسى

`Menu` بىلەن `scrollSpy` نى بىرلەشتۈرۈپ ياسالغان ئوڭ تەرەپتە يۈزۈۋاتقان كاتالوگ كومپونېنتى بولۇپ، ماقالە قۇتىسىدىن `id` سى بار ماۋزۇلارنى ئاپتوماتىك تەكشۈرۈش، سىيرىلغاندا ماسلاشتۇرۇپ يورۇتۇش ۋە SSG تۇراقلىق كاتالوگنى بىۋاسىتە گىدراتسىيە قىلىشنى قوللايدۇ.

## ئىشلىتىش مىسالى

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR ئاپتوماتىك تەكشۈرۈپ نەتىجىلەش
const [setSource, setTitle, unmount] = Toc(aside, 'مۇناۋىسەت', spyScan(article_el))

// SSG تۇراقلىق گىدراتسىيە
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## پارامېتىرلار ۋە ئېكسپورت

- كۆڭۈلدىن كەلگەن ئېكسپورت `Toc(dom, title, src, scroll_view = window, offset = 110)`：`src` مۇقىم ھالدا `[[id, label, level, el?], ...]` ماترىساسى بولۇپ، `spyScan` نىڭ چىقىرىشى بىلەن بىردەك، `[setSource, setTitle, unmount]` نى قايتۇرىدۇ؛ كونېينېردىن سىكاننېرلاش كېرەك بولسا، ئاۋۋال `spyScan(container)` نى چاقىرىش كېرەك
- ئاتلىق ئېكسپورت `tocHydrate(root, scroll_view = window, offset = 110)`: تۇراقلىق نەتىجىلەنگەن `.Menu.Toc` تۈگۈنلىرىنى باشقۇرۇپ سىيرىلغاندا يورۇتۇشنى باغلايدۇ، ئۇلىنىشنى توختىتىش فۇنكسىيەسىنى قايتۇرىدۇ
