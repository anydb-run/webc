# ලිපි වගන්ති සටහන් නැවිගේෂන්

`Menu` සහ `scrollSpy` සංයෝජනයක් මත පදනම් වූ දකුණු පැත්තේ පාවෙන වගන්ති සටහන් සංරචකයකි; එය ලිපි වාහකයෙන් `id` සහිත මාතෘකා ස්වයංක්‍රීයව ස්කෑන් කිරීමට, ස්ක්‍රෝල් සමඟ ඉස්මතු කිරීමට සහ SSG ස්ථිතික වගන්ති සටහන් සෘජුවම හයිඩ්‍රේට් කිරීමට සහාය වේ.

## භාවිත උදාහරණ

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// CSR ස්වයංක්‍රීය ස්කෑන් රෙන්ඩරින්
const [setSource, setTitle, unmount] = Toc(aside, 'සටහන්', article_el)

// SSG ස්ථිතික හයිඩ්‍රේෂන්
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## පරාමිති සහ ආනයනය

- සාමාන්‍ය ආනයනය `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` වාහක මූලද්‍රව්‍යයක් හෝ `[[label, id, level], ...]` සඳහා සහාය වේ; `[setSource, setTitle, unmount]` ආපසු ලබා දෙයි.
- නම් කළ ආනයනය `tocHydrate(root, scroll_view = window, offset = 110)`: ස්ථිතික රෙන්ඩරින් `.Menu.Toc` නෝඩය අත්පත් කරගෙන ස්ක්‍රෝල් ඉස්මතු කිරීම සමඟ බැඳයි; අන්මෝන්ට් ශ්‍රිතයක් ආපසු ලබා දෙයි.
