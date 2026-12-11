# ניווט ציר זמן בכרטיסי תאריכים לפי שנה

ניווט ציר זמן צף לפי שנה, המיועד לרשימות מאמרי בלוג וליומני גרסאות; בגרסת שולחן העבודה מוצג ככרטיסי זכוכית נוזלית ללא צללית חיצונית עם מסגרת בחירה מסוג `3px double`, ובגרסת מובייל (`<= 860px`) מתכווץ אוטומטית למסילת גלילה אופקית צמודה ומלווה במגירת ארכיון מלאה מסוג `Side`; תומך בהצגה דרך CSR והידרוציה סטטית של SSG

## דוגמאות שימוש

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'בלוג',
  [['2026', [['השקת מנוע', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// הידרוציה הדרגתית של DOM סטטי
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## פרמטרים וייצואים

- הייצוא המוגדר כברירת מחדל `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: מחזיר `{ setGroups, setActive, setTitle, unmount }`
- הייצוא המכונה `timelineHydrate(root, pop_dom, onPick)`: ממקם את הכרטיס המודגש בגרסת מובייל במרכז ומצמיד מגירת ארכיון לכפתור ההפעלה, ומחזיר פונקציית פירוק
