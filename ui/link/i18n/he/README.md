# חסימה ללא רענון של קישורים בתוך האתר ופתיחת קישורים חיצוניים בחלון חדש

כלי JS טהור לצד הדפדפן לסיווג קישורים ולחסימת לחיצות. קישורי HTML מאותו מקור מועברים לניהול ללא רענון על ידי הרוטינג או PJAX, ואילו קישורים חיצוניים נפתחים אוטומטית בחלון חדש (תקף לצד ה-Web בלבד).

## דוגמאות שימוש

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## ממשקי יצוא

- `selfLink(a, e, skip_li)`：מונע את המעבר המוגדר מראש של קישורי HTML מאותו מקור ומחזיר `[url, same_doc, hash]` (בקישורים חיצוניים מוסיף אוטומטית `target="_blank"` ו-`rel="noopener noreferrer"` ומחזיר `null`)
- `linkBind(root, onNav, skip_li)`：מייצג אירוע `click` בתוך המכולה, חתימת הפונקציה המזומנת היא `(url, same_doc, hash, link)`, ומחזיר פונקציית פירוק
- `DEFAULT_SKIP_LI`：רשימת קידומות ברירת המחדל למשאבים סטטיים שנמנעים מהם (`/static/`, `/ls/`, `/font/` וכדומה)
