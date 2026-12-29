# תוסף התחברות בהרשאת צד שלישי

תוסף נפרד להתחברות באמצעות חשבון צד שלישי, המיועד ל-[Auth](../Auth/), המזריק לפי דרישה את קריאת ההרשאה ואת רשימת הפלטפורמות, וטוען באופן דינמי את [DropBar](../DropBar/) בעת פתיחת טופס ההתחברות.

## שימוש

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- הפרמטרים מועברים לפי מיקום: `(authorize, provider_li)`.
- תבנית כל פריט היא `[שם לתצוגה, מחלקת CSS, מזהה מספרי של הפלטפורמה]`; המזהה חייב להימנע מ-`1` ועד `8`.
- `provider_li.js` כולל תשע פלטפורמות נפוצות וסגנונות אייקונים תואמים; בעת התאמה אישית של פלטפורמה, ניתן לוותר על ייבוא הקובץ הזה.
