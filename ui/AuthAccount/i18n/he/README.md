# פְּלִיג ניהול חשבונות מרובים

פְּלִיג רשימת חשבונות עצמאית והחלפה המיועד ל־[Auth](../Auth/); באי־רישום, אינו טוען את [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) ו־[Scroll](../Scroll/).

## שימוש

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- הפרמטר האופציונלי `renderAvatar(dom, avatar)` מאפשר התאמת תצוגת האבוטאר; באם לא צוין, ברירת המחדל היא [Avatar](../Avatar/).
- פעולת הכניסה מחדש לחשבונות שהתנתקו ברשימה נקבעת דינמית לפי הערוצים והפְּלִיגים צד־שלי הרשומים כיום.
- באי־רישום פְּלִיג זה, `Auth` עובר ישירות לטופסת כניסה, ללא תצוגת רשימת החשבונות וללא כפתור החזרה לרשימה.
