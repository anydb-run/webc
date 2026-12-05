# כפתור לסירוגין בין שפות וחלון קופץ לבחירה באמצעות גלילה וירטואלית

משלב את רשימת השפות של `@i18n.site/lang`, יחד עם `Box` ו-`Scroll`, כדי לאפשר סירוגין בין שפות ללא טעינה מחדש.

## דוגמה לשימוש

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## תיאור הממשק

- מיצא כברירת מחדל את `I18n(dom, code_li, pop_dom, onPick)`: מצמיד את כפתור סמל השפה ומחזיר את `unmount()`
- מיצא בשם `i18nOpen(pop_dom, code_li, onPick, onClose)`: פותח ישירות את חלון בחירת השפה
