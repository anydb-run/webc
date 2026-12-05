# @webc.site/web

ספריית פרימיטיבים מינימליסטית לפעולות DOM טבעיות בדפדפן, ללא עלויות של DOM וירטואלי או ניתוח תבניות בזמן הרצה.

כל הממשקים במצב הבנייה של [Lynx](https://lynxjs.org/) ניתנים למיפוי אוטומטי באמצעות [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) לפרימיטיביים מקבילים של [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx).

## שימוש

ההדגמה נלקחה מ־[basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// הצמדת סרגל מצב עם פעולת העתקה בלחיצה והחזרת פונקציית פירוק
const mount = (dom) => {
  const root = $div('Copy'),
    btn = $b('Btn'),
    status = $div('Status')

  $txt(btn, 'Copy URL')
  $txt(status, 'Idle')
  $attr(btn, 'role', 'button')
  $style(root, { display: 'flex', gap: '8px' })
  $add(root, btn, status)
  $add(dom, root)

  const unTap = $on(btn, 'tap', async () => {
    await clipWrite(TEXT)
    $cls(root, 'Copy Done')
    $txt(status, 'Copied')
  })

  return () => {
    unTap()
    root.parentNode?.removeChild(root)
  }
}

export default mount
```

## ממשקים

### יצירת צומות

הפונקציות הבאות יוצרות את אלמנט התגית המתאים, ומגדירות את `className` כאשר `cls` שאינו אפס מועבר:

- `$new(tag, cls)`: יצירת אלמנט לפי שם תגית כלשהו
- `$div(cls)`、`$b(cls)`、`$span(cls)`、`$a(cls)`、`$img(cls)`: יצירת צומות סמנטיים נפוצים
- `$scroll(cls)`: יצירת אלמנט מכולה לגלילה
- `$root()`: החזרת `document.body`

### פעולות על צומות

- `$txt(el, text)`: הגדרת `textContent`; כאשר מועברים `null` או `undefined`, המחרוזת נעשית ריקה
- `$cls(el, cls)`: החלפת `className` של האלמנט
- `$attr(el, key, val)`：כותב ערך למאפיין; כאשר `val` הוא `true`, הוא כותב מאפיין ריק, וכאשר `val` הוא `false`, `null` או `undefined`, הוא מסיר את המאפיין
- $style(el, style_obj): תומך במחרוזות סגנון אינטרליניות או במיזוג ישיר של אובייקטי סגנון
- `$add(parent, ...child_li)`：הוספה מסיבית של צאצאים לסוף הרשימה
- `$ins(parent, child, ref)`：מכניס צומת ילד לפני הצומת `ref` (כאשר `ref` מושמט, הצומת מתווסף לסוף)
- `$rm(parent, child)`：מסיר צאצא מסוים מן הצומת האב

### האזנה לאירועים

- `$on(el, evt, fn)`：קושר מאזין לאירוע ומחזיר פונקציית ניתוק; לשם איחוד בין פלטפורמות, שם האירוע `tap` מותאם אוטומטית ל-`click` בדפדפן
- `$esc(fn)`：מאזין ללחיצה על מקש ה-`Escape` באירוע `keyup` בתוך `document.body`; אם הפוקוס נמצא כרגע בתוך `INPUT` או `TEXTAREA`, הוא קודם מבצע איבוד פוקוס, אחרת מפעיל את `fn()` ומחזיר פונקציית ביטול הצמדה

### CSS ו-cssLoad

ייבוא מ-`@webc.site/web/css.js`, לצורך אריזה עצמאית והעמסה אוטומטית וייחודיות של סגנונות ברכיבים המיובאים דרך URL מקוון:

- `css(txt, root = document)`：מסיר כפילויות מ-`root` בהתאם לתוכן הטקסט, תוך העדפת הזרקה באמצעות `CSSStyleSheet` ו-`adoptedStyleSheets`; במקרה של חוסר תמיכה, יורד לגרסה חלופית וכותב לתוך צומת `<style>`
- cssLoad(url, doc = document): מסיר כפילויות לפי URL תקין, ומוסיף `<link rel="stylesheet">` ל-`document.head`

### clipWrite

מיבוא מ-`@webc.site/web/clip.js`, קוראים ל-`navigator.clipboard.writeText(text)` בדפדפן כדי לכתוב טקסט.

### scrollBind

ייבוא מ-`@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`：מקשר את סרגל הגלילה הווירטואלי `bar` / הסרגל `si` ל-`view` ול-`inner`, ומסנכרן את הממדים אוטומטית באמצעות `ResizeObserver` ומשימות זעירות; מחזיר את קבוצת השליטה `[sync, unmount]`.
