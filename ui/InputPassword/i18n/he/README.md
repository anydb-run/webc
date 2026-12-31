# שדה קלט שבו ניתן לצפות בססמה

הפעילו את `webc add InputPassword`. הרכיב משתמש מחדש בתווית הצפה ובשדה הקלט המקורי של [Input](https://webc.site/zh/ui/Input). לחצו על סמל העין מימין כדי להתחליף בין הצגה להסתרה, תוך שמירה על ערך הקלט ומיקום הסמן.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('ססמה חדשה', 'נא להזין ססמה חדשה')
```

- `InputPassword(dom, value?, cls?)` מסתיר סיסמה כברירת מחדל, והערך ההתחלתי ריק. `cls` תומך ב-[סגנונות Input](https://webc.site/zh/ui/Input) כגון `Sm` ו-`Err`.
- כניסה משתמשת ב-`current-password` כברירת מחדל. בעת רישום או איפוס סיסמה, הגדירו את `input.autocomplete` ל-`new-password`.
- `init(label, hint?)` מעדכן בו-זמנית את התווית ואת ההודעה במיקוד; השמטת ההודעה מנקה את ההודעה הקודמת. ניתן לקרות את הפונקציה בתוך קריאת ההזמנה `$i18n`. טקסט קריאת המסך של כפתור הצפייה מעודכן על ידי הרכיב עצמו.
- כאשר מגדירים `input.disabled = true`, כפתור הצפייה מוסתר. קריאה ל-`unmount()` מנקה את הסיסמה, מסירה את הצומת ואת המאזינים.
