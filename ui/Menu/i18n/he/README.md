# תפריט ניווט צדדי צמוד עם זכוכית מט

לוח ניווט תקרה-צדדי מזכוכית נוזלית חלקה (ללא צל חיצוני), המתכווץ/מופיע באופן חלק וסנכרוני עם סרגל הניווט העליון באמצעות `var(--nav-top, 68px)`, תוך הגדרת מיקום וצמצום גובה אזור הראייה. הוא כולל קו הפרדה לכותרות, שרטוט מרובה רמות (`L3`) ופס אינדיקציה כחול משמאל למצב הנוכחי, ותומך בהצגה דינמית באמצעות CSR ובHydration הדרגתי באמצעות SSG.

## דוגמאות לשימוש

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'תיעוד',
  [
    ['התחלה מהירה', '#start', true],
    ['מבנה התוכן', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// הצגת DOM סטטי באמצעות Hydration הדרגתי
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## פרמטרים וייצואים

- הייצוא ברירת המחדל `Menu(dom, title, item_li, onPick)`: פריט הוא `[label, href, active, level]`, מחזיר `{ setItems, setActive, setTitle, unmount }`
- הייצוא בשם `menuHydrate(root, onPick)`: לוקח צומת `.Menu` שהוצג מראש, מחזיר `[setActive, unmount]`
