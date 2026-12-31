# Şəffaf üzən yuxarıya yapışan naviqasiya paneli

Şəffaf, çərçivəsiz, iki tərəfli yuvalı naviqasiya paneli; aşağıdakı məzmunla sol-sağ uyğunlaşma üçün `Lg` layout tokenləri `--w-max` və `--pad-x`-i paylaşır, sürüşdürmə konteyneri ilə aşağı sürüşdükdə avtomatik yığılır, yuxarı sürüşdükdə üzə çıxır və bütün səhifədə `--nav-top` kimi xarici vəziyyətlərlə əlaqələndirmə üçün `rx.hook(true)` əsasında `[onNav, navEmit]` ixrac edir.

## Birləşdirmənin əsas məqamları

`dom` naviqasiya yerləşdirmək üçün nəzərdə tutulub, `scroll_view` isə sürüşdürmənin həqiqətən baş verdiyi konteynerdir. Sol və sağ tərəfdəki məzmunu qaytarılan iki düyünə ayrı-ayrı bağlayın. İxtiyari `onState(hidden, floated)` görünmə/gizlənmə və üzərlənmə vəziyyətlərini qəbul edir. Səhifə çıxarılarkən alt komponentləri, xarici abunəlikləri və naviqasiyanı ayrı-ayrı təmizləyin.

## İstifadə nümunəsi

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Parametrlər və ixraclar

- Standart ixrac `Nav(dom, scroll_view, onState)`: sol və sağ yuvaları və sürüşdürmə ilə görünmə-gizlənmə izləyicisini qoşur, `[left, right, unmount]` qaytarır.
- Adlandırılmış ixraclar `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: mövcud naviqasiya qovşağını bağlayır və görünmə-gizlənmə vəziyyəti bildirişlərini paylaşır.
