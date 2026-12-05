# @webc.site/lynx

ללא React: עטיפה של ממשק Element PAPI הבסיסי של [Lynx](https://lynxjs.org/) וספריית גשר דו־אורכי רב־לשונית.

מספק פרימיטיבי צמדים תואמים לחתימת [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), המאפשרים סינפוּס ישיר של קוד רכיב זהה ל־`main.lynx.bundle` ללא שכבת ריצה של מסגרת.

## שימוש

הדגמה מתוך [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

```js
import {
  $add,
  $b,
  $cls,
  $div,
  $on,
  $txt,
  eventDispatch
} from '@webc.site/lynx'
import { pageInit, renderFlagSet } from '@webc.site/lynx/page.js'

// הצמדת תצוגת הסורט הבין־פלטפורמיות לצומת השורש של עמוד Lynx
const mount = (page) => {
  let count = 0
  const box = $div('Counter'),
    btn = $b('Btn'),
    label = $div('Label')

  $txt(btn, 'Add')
  $txt(label, 'Count: 0')
  $add(box, btn, label)
  $add(page, box)

  const unTap = $on(btn, 'tap', () => {
    ++count
    $cls(box, 'Counter Active')
    $txt(label, 'Count: ' + count)
  })

  return () => {
    unTap()
  }
}

export default mount
```

בהתנעה של האור הראשי ואור הרקע ניתן לחבר כל אחד מ־`mtsI18nBind`, `btsI18nBind` ו־`eventDispatch` לצורך רנדור ושליפה לפי דרישה:

```js
globalThis.__webcEvent = eventDispatch
```

## ממשק

### פרימיטיבי צמדים ואירועים

נקודת הכניסה כברירת מחדל מייצאת קבוצת פרימיטיבים תואמים לחתימת הצד ה־Web:

- יצירת צמדים: `$new`, `$div`, `$b`, `$span`, `$a` (ממפים ל־`__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) ו־`$root()`
- עדכון צמדים: `$txt(el, text)` (מחזק פנימית `__CreateText` ו־`__CreateRawText` באמצעות `WeakMap` וממזג לרענון מיקרו־משימה), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- מנגנון אירועים: `$on(el, evt, fn)` מבצע ריבוי־נתיבים של `__AddEvent` על בסיס תוקן ומערך קריאות חזרה (ממפה `click` ל־`tap`); `eventDispatch(token, evt_data)` מועבר מנקודת הכניסה הגלובלית ומפעיל את קריאות החזרה הרשומות
- תאימות מקום: `$esc()` מחזיר פונקציית פירוק־קישור ריקה, כדי לאפשר קריאה ללא תנאי מצד הקוד העסקי

### מעגל חיים של עמוד ורענון

נעלה מ־`@webc.site/lynx/page.js`:

- `pageInit(page)`: רושם את צומת השורש של העמוד `PAGE` ואת המזהה `__GetElementUniqueID`
- `renderFlagSet(flag)`: מסמן האם נמצאים בשלב רנדור סינכרוני של הפריים הראשון, שבו איננו מצרפים תור רענון מיקרו־משימה נוסף
- `flushSchedule()` / `flushNow()`: ממזגים שינויי פרימיטיבי DOM מרובים באמצעות מיקרו־משימה ומקריאים בצורה מאוחדת את `__FlushElementTree`

### גשר חבילות שפה דו־אורכי

נעלה מ־`@webc.site/lynx/bridge.js` (שמות הקבועים `MSG_I18N_LOAD`, `MSG_I18N_DATA` מגורפים ב־`const.js`):

- `mtsI18nBind(onMessage, i18nApply)`: נוגן את `webc:i18n:data` באור הראשי; לאחר קבלת חבילת השפה כותב למטמון בזמן ריצה ומפעיל רענון עמוד
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: נוגן את `webc:i18n:load` באור הרקע, מבקש את חבילת ה־JSON הצפופה של השפה המתאימה לפי `lang_map` ומעביר בחזרה לאור הראשי

### clipWrite

נעלה מ־`@webc.site/lynx/clip.js`; כותב את תוכן הקליפבורד למארח דרך `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`.

### scrollBind

נעלה מ־`@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: קובע את כיוון הגלילה של `scroll-view` ומחביא את פסי הגלילה של המערכת, נוגן את אירועי `scroll` ו־`contentsizechanged` כדי לסנכרן מיקום ושקיפות של הפס, ומחזיר `[sync, unmount]`.
