# ספריית פרימיטיבים מינימליסטית ונטולת תלותים ל-DOM המקורי של הדפדפן

מכלול כלים לפעולות DOM מקוריות בדפדפן, לקישור אירועים ולניקוי אידמפוטנטי, ללא תלות בצד שלישי; מחליף קוד תבנית שנכתב ידנית ותואם לבדיקות DOM ללא ראש.

## דוגמאות שימוש

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'אישור')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## ממשקי יצוא

- יצירת צמתים: `$new(tag, cls)`、`$div(cls)`、`$b(cls)`、`$btn(cls)` (מגדיר אוטומטית `type="button"`)、`$span(cls)`、`$a(cls)`、`$img(cls)`、`$scroll(cls)`
- קריאה וכתיבה של צמתים: `$txt(el, text)`、`$cls(el, cls)`、`$toggle(el, cls, on)`、`$attr(el, key, val)`、`$get(el, key)`、`$has(el, cls)`、`$find(root, cls)`、`$style(el, obj)`
- פעולות על עץ: `$add(parent, ...children)`、`$ins(parent, child, ref)`、`$rm(parent, child)`、`$clear(el)`、`$root()`
- אירועים וניקוי: `$on(el, evt, fn, opt)` (תומך במיפוי `tap -> click` ובהאזנה פסיבית לגלילה)、`$hub(target, evt, fn)` (מבוסס על `WeakMap + Set` כדי לשתף מאזין מקורי יחיד לפי אירוע יעד, ולנתק אוטומטית כאשר הספירה מגיעה לאפס)、`$esc(fn)`、`un = $un(un_li, onDone)`
