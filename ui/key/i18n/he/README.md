# זיהוי מצב הקלדה והפעלה נגישה

מספק זיהוי רכיבי קלט בעלי עריכה וקישור הפעלה במקשי Enter / Space, לשימוש בכפתורים מותאמים אישית ובקיצורי מקשים גלובליים.

## דוגמאות לשימוש

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## ממשקי יצוא

- `isEditable(el)`：בודק אם הצומת הוא `INPUT`, `TEXTAREA`, `SELECT` או אזור בעל עריכה
- `onKeyTap(el, fn)`：קושר צומת שאינו כפתור מקורי להפעלה במקשי `Enter` ו-`Space` ומחזיר פונקציית ניתוק קישור
