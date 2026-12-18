# අතිසරල මුල් Web DOM මූලික ක්‍රියා පුස්තකාලය

තෙවන පාර්ශ්ව පරායත්තතා රහිත බ්‍රවුසර මුල් DOM මෙහෙයුම්, සිදුවීම් බැඳීම සහ අයිඩම්පොටන්ට් පිරිසිදු කිරීම සඳහා මෙවලම් කට්ටලයකි; අතින් ලියන ප්‍රමිත කේත වෙනුවට භාවිත කළ හැකි අතර හෙඩ්ලෙස් DOM පරීක්ෂණ සමඟ ද සංගත වේ.

## භාවිත උදාහරණය

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'හරි')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## අපනයන අතුරුමුහුණත්

- නෝඩ් නිර්මාණය: `$new(tag, cls)`、`$div(cls)`、`$b(cls)`、`$btn(cls)`（ස්වයංක්‍රීයව `type="button"` සකසයි）、`$span(cls)`、`$a(cls)`、`$img(cls)`、`$scroll(cls)`
- නෝඩ් කියවීම හා ලිවීම: `$txt(el, text)`、`$cls(el, cls)`、`$toggle(el, cls, on)`、`$attr(el, key, val)`、`$get(el, key)`、`$has(el, cls)`、`$find(root, cls)`、`$style(el, obj)`
- වෘක්ෂාකාර මෙහෙයුම්: `$add(parent, ...children)`、`$ins(parent, child, ref)`、`$rm(parent, child)`、`$clear(el)`、`$root()`
- සිදුවීම් සහ පිරිසිදු කිරීම: `$on(el, evt, fn, opt)`（`tap -> click` සම්බන්ධීකරණය සහ නිශ්ක්‍රීය ස්ක්‍රෝල් නිරීක්ෂණය සඳහා සහාය දක්වයි）、`$hub(target, evt, fn)`（`WeakMap + Set` මත පදනම්ව ඉලක්කයේ සිදුවීම අනුව තනි මුල් නිරීක්ෂකයෙකු බෙදාගෙන, ගණන ශුන්‍ය වූ විට ස්වයංක්‍රීයව අසබැඳයි）、`$esc(fn)`、`un = $un(un_li, onDone)`
