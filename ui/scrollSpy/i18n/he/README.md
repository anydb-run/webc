# מעקב הדגשת עוגנים בזמן גלילה

מאזין גלילה קליל ב-JS טהור, המחשב בזמן אמת את אינדקס הכותרת הנקראת כרגע בחלון התצוגה או במכולת הגלילה, ומניע הדגשה אוטומטית של הסרגל הצדדי; כמו כן מספק כלי סריקה אוטומטית של כותרות בשם `spyScan`.

## דוגמאות לשימוש

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## פרמטרים וייצואים

- ייצוא ברירת מחדל `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: מאזין לאירועי גלילה של `scroll_view`, וכאשר אינדקס האלמנט הפעיל משתנה, קורא ל-`onActive(idx, el)`; מחזיר פונקציית ניקוי `unmount()`
- ייצוא מופע `spyScan(container, sel = 'h2[id], h3[id]')`: סורק אלמני כותרות בעלי `id` בתוך המכולה, ומחזיר `[[id, text, level, el], ...]`
