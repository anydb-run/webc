# נתב אינקרמנטלי ל-JSON בצד הלקוח, המבוסס על פרוטוקול מערכים טהורים

חוסם קישורים פנימיים מאותו מקור ומאפשר מעבר בין דפים ללא רענון באמצעות טעינת נתוני מערכים טהורים. תומך בביטול מקביל, מטמון זיכרון, הטענה מוקדמת בעת ריחוף, שמירת מיקום גלילה, מעבר במקום ל-404 ונקודות צימוד להתקדמות טעינה.

## דוגמת שימוש

```js
const [go, curState, cacheClear, unmount] = routeInit(
  (pathname, hash) => ['zh', pathname.slice(1) || 'index', hash],
  async (lang, out, signal) => {
    const res = await fetch('/d/' + lang + '/' + out + '.json', { signal })
    if (res.status === 404) return [RT_NOT_FOUND, [5]]
    return [RT_OK, await res.json()]
  },
  async (page_li) => viewLoad(page_li[0]),
  (main_el, [tpl, mount], page_li) => mount(main_el, page_li),
  { main: 'main.SiteMain', prefetch: false }
)
```

## פרמטרים וייצואים

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: יוזם את הנתב ומחזיר `[go, curState, cacheClear, unmount]`
- הגדרות אופציונליות: `main` (המכל הראשי או בורר, ברירת מחדל `main.SiteMain`), `skip_li` (התעלמות מקידומת), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- קודי מצב: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- אינדקסים של משולש נתיב: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- אינדקסים של משולש חזירה: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
