# પારદર્શક ફ્લોટિંગ સ્ટિકી નેવિગેશન બાર

પારદર્શક, બોર્ડરરહિત દ્વિપક્ષીય સ્લોટ નેવિગેશન બાર, જે નીચેની સામગ્રી સાથે ડાબી-જમણી સંરેખણ માટે `Lg` લેઆઉટ ટોકન `--w-max` અને `--pad-x` શેર કરે છે; સ્ક્રોલ કન્ટેનર સાથે નીચે સ્ક્રોલ કરતાં આપોઆપ સંકોચાવા અને ઉપર સ્ક્રોલ કરતાં ફરી દેખાવાનું સમર્થન આપે છે, તેમજ `rx.hook(true)` આધારિત `[onNav, navEmit]` એક્સપોર્ટ કરે છે, જે આખા પેજને `--nav-top` જેવી બાહ્ય સ્થિતિઓ સાથે સમન્વયિત કરવા માટે ઉપયોગી છે.

## ઉપયોગનું ઉદાહરણ

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## પેરામીટર અને એક્સપોર્ટ

- ડિફૉલ્ટ એક્સપોર્ટ `Nav(dom, scroll_view, onState)`: ડાબા અને જમણા સ્લોટ તેમજ સ્ક્રોલ આધારિત દૃશ્યમાનતા મોનિટરિંગ માઉન્ટ કરે છે, અને `[left, right, unmount]` પાછું આપે છે
- નામવાળા એક્સપોર્ટ્સ `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: પહેલેથી અસ્તિત્વમાં રહેલા નેવિગેશન નોડ્સને બાઇન્ડ કરે છે અને દૃશ્યમાનતાની સ્થિતિની સૂચનાઓ શેર કરે છે
