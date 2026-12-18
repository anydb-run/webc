# סרגל ניווט שקוף צף התקן על התקרה

סרגל ניווט שקוף וחסר מסגרת עם חריצים בשני צדדיו, החולק את אסימוני הפריסה של `Lg`, `--w-max` ו-`--pad-x`, ומיושר שמאלה וימינה עם התוכן שמתחתיו. הוא תומך בכיווץ אוטומטי בעת גלילה מטה במיכל הגלילה ובהופעה צפה בעת גלילה מעלה, ומייצא את `[onNav, navEmit]` המבוסס על `rx.hook(true)` לתיאום בכל הדף עם מצבים חיצוניים כגון `--nav-top`.

## דוגמאות שימוש

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## פרמטרים וייצוא

- ייצוא ברירת המחדל `Nav(dom, scroll_view, onState)`: מחבר את החריצים השמאלי והימני ואת מאזין ההופעה וההסתרה בגלילה, ומחזיר `[left, right, unmount]`
- ייצואים בעלי שם `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: קישור צומת ניווט קיים ושיתוף הודעות על מצב ההופעה וההסתרה
