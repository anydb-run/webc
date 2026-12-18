# ניווט ציר זמן בכרטיסי תאריכים לפי שנה

רשימת כרטיסי תאריכים מקובצים לפי שנה, המיועדת לרשימת מאמרי בלוג וליומן גרסאות. במחשבים שולחניים מוצגת כסרגל צד נצמד, ובמסכים צרים (`<= 860px`) מתדרדרת לרשימה רגילה ברוחב הדף. תומכת בהצגה באמצעות CSR ובאידרוציה סטטית באמצעות SSG.

## דוגמאות שימוש

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'בלוג',
  [['2026', [['השקת מנוע', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// הידרוציה הדרגתית של ה-DOM הסטטי (הצמדת מסנן נפתח לפי תגית)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## פרמטרים וייצואים

- היצוא כברירת מחדל `Timeline(dom, title, group_li, onPick, extraRender)`: מחזיר `{ setGroups, setActive, setTitle, unmount }`
- היצוא המנוהל `timelineHydrate(root)`: מבצע הידרוציה של מסנן הסינון הנפתח `.TagFilter` שהוצג ישירות באמצעות SSR ומשלב אותו ב-`ui/TagFilter`; סומן לפי `data-tag` של הכרטיס, מסתיר כרטיסים שאינם תואמים ושנים ריקות, ומחזיר פונקציית פירוק
