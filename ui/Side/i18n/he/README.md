# Side פאנל המגירה הצדדית

רכיב מגירה צדדית בחלקה החוצה בסגנון גלווילמורפיזם, עם גלילה וירטואלית מובנית של `ui/Scroll`, סגירה באמצעות מסכה, מקש קיצור Esc ותנועת החלקה לסגירה במכשירים ניידים.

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
