# מעבר רך ללא רענון בדפי SSG וחיי מחזור של איי בודדים

מנוע PJAX המשכלל בהדרגה המבוסס על `ui/link` ועל Fetch + DOMParser (מתאים רק לסביבת Web): שואב אוטומטית את HTML היעד מאותו מקור, מסנכרן סגנונות כותרת וסקריפטי מודולים לפי הצורך, מפרק את איי הבדפים הישנים ומרכיב את איי הבדפים החדשים.

## דוגמאות לשימוש

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## יצוא ממשקים וקבועי תצורה

- `pjaxInit(conf_li)` – מקבל תצורה לפי `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`), מחזיר `[go, unmount]`
- `pjaxHook(key, mountFn)` – רישום פוטנטי לאורך מספר נקודות כניסה של Bundle של פונקציית מענה להרכבת איי בדפים: `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)` – מפעיל באופן תוכנתי מעבר פנימי ללא רענון
