# קליפת ההתח

`Auth` אחראי לכניסה, לרישום, לחלון איפוס סיסמה ולעריכת תהליך משובץ; אינו כולל בעצמו מימוש של ערוץ ספציפי, פלטפורמת צד שלישי או רשימת חשבונות. ניהול מצב, שידור וקבועי פרוטוקול ממוקמים במודול הסקריפט הטהור [user](../user/); יכולות ספציפיות נרשמות לפי דרישה באמצעות `use(...)`:

- [AuthAccount](../AuthAccount/): רשימת חשבונות מרובים, החלפה, יציאה והסרה
- [AuthMail](../AuthMail/): כניסה בסיסמה בדוא"ל, רישום ואיפוס סיסמה
- [AuthSms](../AuthSms/): כניסה בסיסמה בטלפון נייד, כניסה בקוד אימות ב-SMS, רישום ואיפוס סיסמה
- [AuthOauth](../AuthOauth/): כניסה בהרשאת חשבון צד שלישי

אם הצעד המתאים לא נרשם או לא מופעל, `InputPhone`, `DropBar`, `DropChoice`, `ManageList`, `Pop`, `Scroll`, `Avatar`, `TabLine`, `InputCode` ו-`BoxMd` לא יטענו; במהלך הטעינה יוצג באופן אחיד [Load](../Load/).

## שימוש בסיסי

```js
import { init, onAuth, use } from './ui/user/_.js'
import { authOpen } from './ui/Auth/_.js'
import authAccount from './ui/AuthAccount/_.js'
import authMail from './ui/AuthMail/_.js'

init(accountLi, switchAccount, signout, signoutAll, forget, settings, agreementUrl)
use(
  authAccount(),
  authMail(loginEmail, sendEmail, resetEmail, signupEmail)
)
const off = onAuth((uid, rows) => {
  console.log(uid, rows)
})
```

- כאשר מופעל אופן כניסה אחד בלבד (למשל, רישום `AuthMail` בלבד), סרגל `TabLine` לא יוצג בחלק העליון.
- כאשר ברישום או באיפוס סיסמה קיים ערוץ זמין אחד בלבד, לחיצה תוביל ישירות לטופס המתאים תוך דילוג על עמוד בחירת ערוץ; בשני ערוצים או יותר יוצג עמוד בחירה דינמי; ללא ערוץ זמין — הכניסה תוסתר.
- כאשר `AuthAccount` לא נרשם, פתיחת החלון תוביל ישירות לטופס כניסה, ללא הצגת כפתור "חזרה לרשימת חשבונות".
- מופע מבודד מופעל באמצעות `authBind()` ומחזיר `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`.

## הדגמה ומתגי יכולות

עמוד ההדגמה מציע חמישה מתגים — "ניהול חשבונות", "דוא"ל", "סיסמה בטלפון נייד", "SMS", "כניסת צד שלישי" — המפעילים בזמן אמת את `use(...)` להחלפת התוספים המרשומים, לצורך אימות השינויים בסרגל הניווט, בעמוד בחירת ערוצי רישום/איפוס וברשימת החשבונות.
