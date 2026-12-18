# ලිපි වගන්ති සටහන් නැවිගේෂන්

`Menu` සහ `scrollSpy` සංයෝජනයක් මත පදනම් වූ දකුණු පැත්තේ පාවෙන වගන්ති සටහන් සංරචකයකි; එය ලිපි වාහකයෙන් `id` සහිත මාතෘකා ස්වයංක්‍රීයව ස්කෑන් කිරීමට, ස්ක්‍රෝල් සමඟ ඉස්මතු කිරීමට සහ SSG ස්ථිතික වගන්ති සටහන් සෘජුවම හයිඩ්‍රේට් කිරීමට සහාය වේ.

## භාවිත උදාහරණ

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR ස්වයංක්‍රීය ස්කෑන් රෙන්ඩරින්
const [setSource, setTitle, unmount] = Toc(aside, 'අන්දර්ග', spyScan(article_el))

// SSG ස්ථිතික හයිඩ්‍රේෂන්
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## පරාමිති සහ ආනයනය

- ස්වභාවික ආපසු ගෙය `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` යනු `[[id, label, level, el?], ...]` ක්ෂුද්‍රතාවයක් ලෙස ස්ථිරව සූචිකරණය කර ඇති අතර, `spyScan` ප්‍රතිදානයට සමාන වේ; `[setSource, setTitle, unmount]` ආපසු ලබා දෙයි; පාත්‍රයක ස්කෑන් කිරීම අවශ්‍ය නම්, පළමුව `spyScan(container)` කැඳවිය යුතුය.
- නම් කළ ආනයනය `tocHydrate(root, scroll_view = window, offset = 110)`: ස්ථිතික රෙන්ඩරින් `.Menu.Toc` නෝඩය අත්පත් කරගෙන ස්ක්‍රෝල් ඉස්මතු කිරීම සමඟ බැඳයි; අන්මෝන්ට් ශ්‍රිතයක් ආපසු ලබා දෙයි.
