# NavMenu תפריט ניווט עליון רספונסיבי

בשולחן העבודה מציגים קישורי ניווט בצורת קפסולת זכוכית בכיוון אופקי (הפריט הפעיל כרגע נושא דגש מסגרת כפולה `.A`); כשרוחב הווייופורט `<= 700px`, התפריט מתקפל אוטומטית לכפתור המבורגר עגול, ולחיצה עליו פותחת את מגירת הניווט הצדדית `ui/Side`. התפריט תומך גם ברשימת קישורי HTML מסוג `<a>` עם הידרציה הדרגתית ורינדור סטטי.

## שימוש

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// חימום בצד הלקוח
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['דף הבית', '/zh/', true],
    ['תיעוד', '/zh/doc/dev', false],
    ['רכיבים', '/zh/ui/', false]
  ],
  document.body
)

// SSG רינדור HTML סטטי עם הידרציה הדרגתית (שומר על תגיות `<a>` להפקה ישירה ל-SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## מאפיינים

- בשולחן העבודה `.NavList > .NavLink` ובמגירה הניידת `.NavDrawer > .NavLink` משתמשים באותו מצב
- המצב הפעיל `.A` משתמש באפקט גלסמורפיזם ובמסגרת כפולה בעובי `3px double`
- תומך בהפקה ישירה מראש ב-SSG וברינדור בצד הלקוח ב-Web
