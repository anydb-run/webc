# מכלית קלה למערכת גלילה וירטואלית מוגדלת בשני קצוות

הסתר את סרגל הגלילה המקורי וצייר סרגלי גרירה צפים בשני הצירים, בהתאמה ל-Web ול-Lynx `scroll-view`.

## דוגמת שימוש

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## פרמטרים וערכי החזרה

- צומת מארח חיצוני עם גובה או רוחב קבועים
- `axis`：כיוון הגלילה, `'v'` (אנכי) או `'h'` (אופקי)
- שם מחלקת סגנון נוסף
- `[inner, unmount, sync]` — מכל התוכן, פונקציית הרס ופונקציית חישוב מחדש של הממדים
