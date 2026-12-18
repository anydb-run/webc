# ניווט במבנה המאמר

רכיב מבנה צף ימני המבוסס על שילוב של `Menu` ו-`scrollSpy`. תומך בסריקה אוטומטית של כותרות בעלות `id` מתוך מכולת המאמר, בהארה המתואמת לגלילה, ובהידרציה ישירה של תוכן עניינים סטטי ב-SSG.

## דוגמאות לשימוש

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// סריקה והצגה אוטומטיות ב-CSR
const [setSource, setTitle, unmount] = Toc(aside, 'תוכן עניינים', spyScan(article_el))

// הידרציה סטטית ב-SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## פרמטרים ופלט

- הייצוא המוגדר כברירת מחדל `Toc(dom, title, src, scroll_view = window, offset = 110)`‏: `src` מוגדר תמיד כמערך מסוג `[[id, label, level, el?], ...]`, תואם לפלט של `spyScan`, ומחזיר `[setSource, setTitle, unmount]`; בעת הצורך לסרוק מתוך מכולה יש להזמין קודם את `spyScan(container)`
- פלט מנוהל: `tocHydrate(root, scroll_view = window, offset = 110)`: לוקח שליטה על צומת `.Menu.Toc` שהוצג סטטית ומקשר אותו להארה בזמן גלילה, ומחזיר פונקציית פירוק
