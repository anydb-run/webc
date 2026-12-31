# ניווט במבנה המאמר

רכיב מבנה צף ימני המבוסס על שילוב של `Menu` ו-`scrollSpy`. תומך בסריקה אוטומטית של כותרות בעלות `id` מתוך מכולת המאמר, בהארה המתואמת לגלילה, ובהידרציה ישירה של תוכן עניינים סטטי ב-SSG.

## נקודות מפתח להתממשקות

ראשית, העלו את תוכן הגוף, ולאחר מכן העבירו את התוצאה של `spyScan(article)` לספר התוכן. לאחר החלפת המאמר, קראו ל-`init(title, src)`; הרכיב יחליף את מאזין הגלילה הישן. כאשר משתמשים במיכל גלילה מותאם אישית, העבירו את אותו מיכל לספר התוכן. בעת הסרה, קראו ל-`unmount()`.

## דוגמאות לשימוש

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// סריקה והצגה אוטומטיות ב-CSR
const [init, unmount] = Toc(aside)
init('ספר תוכן', spyScan(article_el))

// הידרציה סטטית ב-SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## פרמטרים ופלט

- `Toc(dom, scroll_view = window, offset = 110)` מחזיר `[init, unmount]`.
- `init(title, src)` מעדכן באופן סינכרוני את הכותרת ואת ספר התוכן. `src` הוא מערך מסוג `[[id, label, level, el?], ...]`, התואם לתוצאה של `spyScan`.
- פלט מנוהל: `tocHydrate(root, scroll_view = window, offset = 110)`: לוקח שליטה על צומת `.Menu.Toc` שהוצג סטטית ומקשר אותו להארה בזמן גלילה, ומחזיר פונקציית פירוק
