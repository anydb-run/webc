# כשה־RPC דורש התחברות, נפתח אוטומטית חלון התחברות

הריצו `webc add Auth.hix` כדי להתקין את [Auth](https://webc.site/zh/ui/Auth) ואת מתאם ה־RPC. כאשר האתר כבר קרא את [init(url) של api](https://webc.site/zh/ui/api), מספיק להפעיל את ניהול החשבונות ולבחור את שיטת ההתחברות, ללא צורך לקשר שוב את חלון הקופץ.

## חיבור עצמאי

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## ערכי ההחזרה של ממשק החשבונות

המתאם משתמש ישירות ב־[ממשק החשבונות של Auth](https://webc.site/zh/ui/Auth). בעת חיבור ה־RPC שנוצר, אלה התוצאות של כל פונקציה לאחר הצלחה.

- `accountLi()` מחזיר מערך המורכב מ־`[uid, name, state, method, account?, avatar?]`; רשימה ריקה מחזירה `[]`. עבור חשבון צד שלישי, `method` הוא מזהה הפלטפורמה, ושם הפלטפורמה מתורגם על ידי הצד הקדמי. `avatar` האופציונלי הוא כתובת תמונת הפרופיל.
- `loginEmail(email, password)` ו־`switchAccount(uid)` מחזירים `[uid, name]`. התחברות בסיסמת טלפון, בהודעת SMS ובחשבון צד שלישי משתמשות גם הן במבנה זה.
- `signout(uid)`, `signoutAll()` ו־`forget(uid)` מחזירים `ACCEPTED` (1). פעולה שנדחתה מחזירה `REJECTED` (0), וחשבון שלא נרשם בעת ההתחברות מחזיר `NOT_REGISTERED` (-1). חריגה בבקשה מועלית ישירות.

## חלון ההתחברות והבקשה המקורית

- `authHix()` קושר את `authDialog` ל־RPC. בעת התאמת חלון קופץ אישית, קראו את `init(dialog)`; שתי השיטות מחזירות פונקציית התנתקות.
- `dialog()` מחזיר `[result, close]`. בעת התחברות מוצלחת, `await result` מחזיר `[uid, name]`; בעת הסגירה הוא מחזיר `false`. `close()` סוגר את הממשק בלבד, וההתחברות שכבר נשלחה ממשיכה להתבצע.
- כאשר מתקבל `NeedSignin`, בקשות מקבילות משתמשות באותו חלון קופץ. כל בקשה עדיין נכשלת במצבה המקורי; לאחר ההתחברות המוצלחת, הקוד העסקי יחליט אם לנסות שוב. כאשר ניהול החשבונות טרם הופעל, חלון הקופץ אינו מוצג.
- בעת מעבר בין אתרים, קראו את `offDialog()` כדי לסגור את חלון הקופץ ולבטל את הקישור, ולאחר מכן קראו את `offEmail()`, `offAccounts()` ו־`offRpc()` כדי לשחרר את ההגדרות האחרות.
