# ניווט במבנה המאמר

רכיב מבנה צף ימני המבוסס על שילוב של `Menu` ו-`scrollSpy`. תומך בסריקה אוטומטית של כותרות בעלות `id` מתוך מכולת המאמר, בהארה המתואמת לגלילה, ובהידרציה ישירה של תוכן עניינים סטטי ב-SSG.

## דוגמאות לשימוש

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// סריקה והצגה אוטומטיות ב-CSR
const [setSource, setTitle, unmount] = Toc(aside, 'תוכן עניינים', article_el)

// הידרציה סטטית ב-SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## פרמטרים ופלט

- פלט מובלע: `Toc(dom, title, src, scroll_view = window, offset = 110)`: ה-`src` תומך באלמנט מכולה או ב-`[[label, id, level], ...]`, ומחזיר `[setSource, setTitle, unmount]`
- פלט מנוהל: `tocHydrate(root, scroll_view = window, offset = 110)`: לוקח שליטה על צומת `.Menu.Toc` שהוצג סטטית ומקשר אותו להארה בזמן גלילה, ומחזיר פונקציית פירוק
