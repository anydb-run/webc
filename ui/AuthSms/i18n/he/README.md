# תוסף התחברות בטלפון ובסמס

תוסף ערוץ טלפון נפרד המיועד ל-[Auth](../Auth/), המזין לפי דרישה התחברות באמצעות סמס, התחברות באמצעות סיסמת טלפון, שליחת קוד אימות, איפוס סיסמה וקריאה חוזרת לרישום.

## שימוש

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- הפרמטרים מועברים לפי מיקום: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- כאשר התחברות באמצעות סיסמת טלפון והתחברות באמצעות סמס מופעלות בו-זמנית, הלשוניות העליונות יטענו דינמית לפי דרישה את [DropChoice](../DropChoice/) כדי לאפשר מעבר בין שיטות המשנה.
- כאשר מופעלת רק אחת מהשיטות, `DropChoice` לא ייטען.
- [InputPhone](../InputPhone/) נטען לפי דרישה באמצעות `import` דינמי רק כאשר טופס הטלפון נפתח.
