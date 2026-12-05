# רכיב החלפת לשונויות (תומך פאנלים אופציונליים ושמירה מקומית)

רכיב שורת לשונויות בין-פלטפורמות, תומך החלפה בין לשונויות ניווט בלבד ותצוגת לשונויות עם פאנלי תוכן.

## דוגמת שימוש

```js
import Tab from './Tab/_.js'
import { $txt } from '@webc.site/web'

const [setVal, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## פרמטרים וערכי חזרה

- `dom`: נקודת הצמדה למארח
- `item_li`: מערך הגדרות לשונויות `[[val, label, renderPanel?], ...]`, כאשר `label` יכול להיות מחרוזת או פונקציה
- `active_val`: ערך הפריט הנבחר בברירת מחדל
- `onChange(val)`: קריאת חזרה לשינוי הפריט הנבחר
- `store_key`: שם מפתח אופציונלי לאחסון מתמשך ב-`localStorage`
- מחזיר `[setVal, unmount]`: פונקציית החלפה יזומה ופונקציית ניקוי
