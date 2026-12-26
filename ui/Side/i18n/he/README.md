# Side פאנל המגירה הצדדית

רכיב מגירה צדדית בחלקה החוצה בסגנון גלווילמורפיזם, עם גלילה וירטואלית מובנית של `ui/Scroll`, סגירה באמצעות מסכה, מקש קיצור Esc ותנועת החלקה לסגירה במכשירים ניידים.

## נקודות מפתח לחיבור

העבירו את המארח ואת `render(body, close)` כדי ליצור מגירה, וקראו ל-`open()` כדי להציגה. `close()` מסתיר את המגירה תוך שמירה על התוכן, ופונקציית `onClose()` האופציונלית מתבצעת בעקבותיה. להסרה קבועה, קראו ל-`unmount()`, שתבצע גם את לוגיקת הניקוי המוחזרת על ידי פונקציית ההצגה של התוכן.

## שימוש

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'תוכן המגירה'
  item.onclick = close
  body.append(item)
})

side.open()
```

## פרמטרים

- `dom`: המכל האב שאליו יוצמד צומת המגירה
- `render(body, close)`: פונקציית משוב להצגת התוכן, יכולה להחזיר פונקציית ניקוי
- `side`: כיוון החלקה החוצה, אפשרויות: `'left'` (ברירת מחדל), `'right'`, `'top'`, `'bottom'`
- `onClose`: פונקציית משוב המופעלת בעת הסגירה

מחזיר `{ open, close, toggle, isOpen, body, sync, unmount }`.
