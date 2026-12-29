# מצב התחברות ורישום תוספים

`user` היא תשתית סקריפטית טהורה, ללא ממשק משתמש וללא עיצוב, המשמשת ל-[Auth](../Auth/) ולרכיבי התחברות מתקנים שונים ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) לשיתוף מצב חשבון, שידור בין לשוניות וקבועי פרוטוקול.

## מצב גלובלי וממשקי סשן

- `USER_ID`: מזהה המשתמש המחובר; אם אין משתמש מחובר – `0`
- `USER`: מערך שורת המשתמש הנוכחי `[uid, name, state, via, account?, avatar?]`; אם אין משתמש מחובר – `null`
- `USER_LI`: תמונת מצב של רשימת החשבונות המקומית
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: קושר את ממשקי ה-backend של החשבון
- `onAuth(renderUser, showError?)`: מנוי לשינויים בחשבון; המנוי הראשון מפעיל מיד שאילתה ומשחזר את תמונת המצב העדכנית
- `authRefresh()`: מרענן את תמונת המצב של החשבון הנוכחי ומודיע ללשוניות מאותו מקור
- `setBroadcast(name)`: מפעיל או מכבה הודעות פקיעה בין לשוניות באמצעות `BroadcastChannel`
- `use(...plugin_li)`: מרשם או מחליף תוסף לפי מזהה התוסף; מחזיר פונקציית ניקוי המבטלת רק את הרישום של התוסף עצמו
- `pluginLi()` / `onPlugin(fn)`: קורא או מנוי לרשימת התוספים הרשומים
- `sessionNew(onState?)`: יוצר סשן ומופע רישום תוספים מבודדים לחלוטין, לשימוש בתצוגות מקדימות ובתרחישים של מופעים מרובים

## קבועי פרוטוקול

כל קבועי קודי המצב, מספרי המצב ואינדקסי המערכים מיובאים באופן אחיד מ-`./ui/user/_.js`; התקשורת מבוססת מערכי טופל טהורים, ללא ממשקי אובייקטים:

- תוצאות ומצבים: `NOT_REGISTERED` (-1), `REJECTED` (0), `ACCEPTED` (1), `EXITED` (0), `SIGNIN` (1), `CURRENT` (2)
- מספרי מצב ותוספים: `EMAIL` (1), `SIGNUP` (2), `RESET` (3), `SMS` (4), `PHONE` (5), `PROVIDER` (6), `MANAGE` (7), `ACCOUNT` (8)
- סוגי תוספים: `PLUG_CHANNEL` (1), `PLUG_OAUTH` (2), `PLUG_ACCOUNT` (3)
- אינדקסים בשורת החשבון: `U_ID`, `U_NAME`, `U_STATE`, `U_VIA`, `U_ACCOUNT`, `U_AVATAR`
