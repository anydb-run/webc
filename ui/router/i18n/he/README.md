# ניווט לקוח וסירוג עמודים

אתחלו את הניווט בארבע פונקציות הכרחיות. לאחר הגדרת התנהגויות אופציונליות, קראו ל־`mount(main)` כדי לקשר את המכולה הראשית ולהתחיל לנתב קישורים בתוך האתר.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## ארבע הפונקציות ההכרחיות

- `routeParse(pathname, hash)` מחזירה `[lang, out, hash, canonicalPath?]`, כלומר: שפה, מזהה עמוד, עוגן ונתיב תקני.
- `pageLoad(lang, out, signal)` משיגה נתוני עמוד ומחזירה `[RT_OK, page_li, side_li?]`. אם העמוד לא נמצא, מחזירה `[RT_NOT_FOUND, page_li]`; בכישלון רשת, מחזירה `[RT_NET_ERR, err]`.
- `viewLoad(page_li, is_nf, signal)` טוענת את מודול התצוגה; `is_nf` מציינת אם מדובר בעמוד 404.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` מרכיבה את התצוגה ויכולה להחזיר פונקציית פירוק עבור העמוד הנוכחי.

## התנהגויות אופציונליות

- `setKeepScroll(['ui/index'])` מגדירה, לפי מזהה עמוד, רשימה של עמודים שבהם יש לשמור את מיקום הגלילה. בעת עזיבה נשמר המיקום לפי הנתיב ופרמטרי השאילתה; בחזרה דרך קישור רגיל, המיקום משוחזר מיד לאחר הרכבת התצוגה. קישור עם עוגן מתמקד תחילה ביעד, אך צעדי קדימה ואחורה בדפדפן משחזרים את המיקום של עת עזיבת העמוד.
- `setSkip(prefix_li)` מגדירה קידומת נתיבים שיש לדלג עליה. `setHashRoute(true)` משמש לניווט עוגנים במצב לא מקוון. `setCache(false)` ו־`setPrefetch(false)` מנטרלים, בהתאמה, את מטמון העמודים ואת הטעימה המוקדמת בעת צביעה.
- `setOnStart(fn)` מבצעת `fn(url)` לפני הבקשה ויכולה להחזיר פונקציה המורה על עצירת הטעינה. `setInitialCleanup(fn)` מספקת את לוגיקת הפירוק של העמוד הראשוני.
- `setOnSwap(fn)` מבצעת `fn(page_li, side_li, route_li, is_nf, signal)` לפני החלפת התצוגה. `setOnDone(fn)` מבצעת `fn(url, canonicalPath, hash, is_nf)` לאחר ההשלמה. `setOnError(fn)` מקבלת `fn(url, err)`.

## פעולות עמוד

`go(url, force?)` יוזמת ניווט; `curState()` קוראת את המיקום הנוכחי; `cacheClear()` מנקה את המטמון. בעת עזיבת האפליקציה קוראים ל־`unmount()` כדי לבטל בקשות מתמשכות, להסיר מאזינים ולפרק את העמוד הנוכחי.
