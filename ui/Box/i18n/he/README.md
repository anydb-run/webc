# חלון קופץ מודלי (תומך במסך סמוי, כפתור סגירה וסגירה באמצעות מקש Esc)

החלון הקופץ מוצג במרכז, וניתן להתאים אישית את תוכן הכרטיס. לחיצה על כפתור הסגירה העגול שמתחת לכרטיס או על המסכה תסגור אותו. בעת צבירת כמה חלונות קופצים, לחיצה על `Esc` תסגור רק את העליון ביותר.

## כרטיס משובץ

קראו ב-`boxCard(cls?)` כדי ליצור כרטיס שמשותף מראה עם החלון הקופץ. השתמשו ב-`$add(dom, card)` להחדירה לדף; התוכן מותקן על ידי הצד הקורא. לכרטיס משובץ אין מסכה, כפתור סגירה או האזנה למקלדת, והוא מתאים לתצוגה מקדימה של טפסים.

## חלונות קופצים שכבר קושרו

- [Confirm](https://webc.site/zh/ui/Confirm) מחכה לאישור המשתמש באמצעות `await Confirm(כותרת, תיאור)`.
- [BoxMd](https://webc.site/zh/ui/BoxMd) מציג מסמך Markdown באמצעות `await BoxMd(url)`.
- [Auth](https://webc.site/zh/ui/Auth) יוזם את ניהול החשבונות, מרשם את אמצעי ההתחברות כנדרש, ואז קורא ישירות ב-`await authOpen()`.
- [Captcha](https://webc.site/zh/ui/Captcha) משתמש ב-`const [, open] = init(load, submit)` ואז קורא ב-`await open()`.
- [I18n](https://webc.site/zh/ui/I18n) ו-[Search](https://webc.site/zh/ui/Search) מספקים בהתאמה את `i18nOpen` ואת `searchOpen`; לאחר הקריאה מחזירים פונקציה לסגירה ידנית.

## המתנה לפעולת המשתמש

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'אישור'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

קריאת `boxOpen(render, cls, signal?, dom?)` וביצוע `done()` מסמנת אישור ומחזירה `true`. מסכה, כפתור סגירה, Esc או אות ביטול מחזירות `false`. בעת הסגירה: קודם מוסר התוכן, אחר-כך מוחזר מיקוד הקודם, ואז מסתיימת ההמתנה.

## ניהול חלונות קופצים ותוצאות

- `boxDialog(render, cls, dom?)` מחזיר `[result, close]`. קריאת `done(value)` מסיימת ומחזירה את תוצאת העסק; קריאת `close()` בעת הסגירה גורמת ל-`await result` להחזיר `false`.
- `boxScope(dialog)` מחזיר `[open, dismiss]`. `await open(...args)` מחכה לתוצאה. בעת הסרת הדף השייך, קריאת `dismiss()` תסגור רק את החלונות שנפתחו בדף זה; פעולות עסק שנשלחו כבר ימשיכו להתבצע.

## שליטה עצמאית בסגירה

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'תוכן ההודעה')
  $add(card, title)
  return () => {}
})
```

## הסבר הפרמטרים

- היצוא המוגדר כברירת מחדל, `Box(render, dom?, cls?, onClose?, closable?)`, מחזיר את פונקציית הסגירה הידנית `close()`.
- `render(card, boxClose)`：מרכיב את תוכן החלון הקופץ ומחזיר פונקציית ניקוי לסגירה
- התליית מכל היעד, ברירת המחדל משתמשת ב-$root()
- `cls`: שם מחלקה נוסף שמוצמד לצומת השורש `.Box` (למשל `Wide` לחלון קופץ רחב)
- `onClose`: פונקציית גיבוי להודעה לאחר סגירת החלון הקופץ
- `closable`: האם לאפשר סגירה בלחיצה על המסכה, בכפתור הסגירה ובמקש `Esc`; ברירת המחדל: `true`
