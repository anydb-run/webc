# පාරදෘශ්‍ය පාවෙන ඉහළට ඇලෙන නැවිගේෂන් බාර්

පාරදෘශ්‍ය, රාමුවක් නැති ද්විපාර්ශ්වික ස්ලොට් සහිත නැවිගේෂන් තීරුවක්; පහළ අන්තර්ගතය සමඟ වම්-දකුණු පෙළගැස්ම සඳහා `Lg` පිරිසැලසුම් ටෝකන `--w-max` සහ `--pad-x` බෙදාගනී. ස්ක්‍රෝල් කන්ටේනරය පහළට ස්ක්‍රෝල් වන විට ස්වයංක්‍රීයව සංකෝචනය වීම සහ ඉහළට ස්ක්‍රෝල් වන විට මතු වීම සහාය දක්වයි. එමෙන්ම `rx.hook(true)` මත පදනම් වූ `[onNav, navEmit]` අපනයනය කරයි; එය මුළු පිටුවම `--nav-top` වැනි බාහිර තත්ත්ව සමඟ සම්බන්ධ කිරීමට භාවිත කළ හැක.

## භාවිත උදාහරණය

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## පරාමිති සහ අපනයන

- පෙරනිමි අපනයනය `Nav(dom, scroll_view, onState)`: වම් සහ දකුණු ස්ලොට් සවි කර, ස්ක්‍රෝල් කිරීම අනුව පෙන්වීම/සැඟවීම නිරීක්ෂණය කරයි; `[left, right, unmount]` ආපසු ලබා දෙයි.
- නම්ගත අපනයන `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: දැනටමත් පවතින නැවිගේෂන් නෝඩ් බැඳ, පෙන්වීම/සැඟවීම තත්ත්ව දැනුම්දීම් බෙදාගනී.
