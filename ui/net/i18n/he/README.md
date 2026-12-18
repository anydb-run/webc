# הגדרות רשת וממשקים כלליות

מודול קל להגדרות כלליות ובקשות המבוסס על `@i18n.site/icode/hix/net.js`, ללא שינוי `globalThis.fetch`.

- `netConf(opt_li)`: מגדיר לפי רשימת טפלים `[קבוע מפתח, ערך]` את קידומת ה-API הכללית, שכבת התקשורת, מעבד קוד האימות ופונקציית המשוב לשגיאות
- `apiUrl(path)`: מחבר נתיב יחסי לקידומת ה-`NET_API` הכללית (`CONF[NET_BASE]`), ומחזיר כתובת מוחלטת כפי שהיא
- `fReq` / `fTxt` / `fJson` / `fBin`: כוללים ברירת מחדל אימות, מצרפים אוטומטית את ראש השפה הנוכחי של `@webc.site/i18n` בשם `accept-language`; מצב רשת או מצב שאינו מוצלח מפעילים אוטומטית את `NET_ON_ERR`
- `fRaw(url, init)`: מחבר את `apiUrl`, כולל אימות ואת `accept-language`, ומחזיר `[status, Uint8Array]` לשימוש ברכיבי אינטראקציה בינאריים הזקוקים להבחנה עצמאית בין קודי מצב
- `optPick(opt_li, key)`: קורא פריט הגדרה מרשימה מסוג `[[מפתח, ערך], ...]` לפי סדר ההתכתבות המאוחרת

## קבועי פריטי הגדרה

- `NET_API`: קידומת ה-API הראשית; נכתב באמצעות `set(NET_BASE, val)`
- `NET_FETCH`: פונקציית העברה מותאמת אישית `(url, init) => Promise<Response>`; העברת `null` מחזירה ל-`fetch` המקורי
- `NET_ON_CAPTCHA`: פונקציית טיפול בקוד אימות הנרשמת באמצעות `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`: פונקציית משוב כללית לשגיאות `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// הגדרת קידומת הממשק הכללית, חלון קופץ לקוד אימות והודעות שגיאה
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
