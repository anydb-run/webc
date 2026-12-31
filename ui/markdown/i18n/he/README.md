# מפרש Markdown מבוסס מכונת מצבים ללא ביטויים רגולריים

מפרש CommonMark / GFM / Frontmatter / Math Markdown ומקדם ל-HTML, המיושם כמכונת מצבים ב-JS טהור; קוד הניתוח המרכזי ללא ביטויים רגולריים, עם סינון אבטחת HTML איזומורפי מובנה וייבוא דינמי של `ui/math` להצגת נוסחאות לפי הצורך.

## שימוש

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` ו-`toHtml(md_text, opt)` משתמשים באותן אפשרויות הצגה. כל קריאה ל-`mdOptions()` יוצרת מופע עצמאי.

- `setBreaks`, `setStripH1`, `setHeadingIds` ו-`setExtBlank` שולטים בהתאמה בהפיחות שורה, בהסרת כותרות רמה 1, ביצירת מזהי כותרות ובפתיחת קישורים חיצוניים בחלון חדש.
- `setPrefix(href_prefix, src_prefix = '')` מגדיר בבת אחת את קידומת הקישורים ואת קידומת המשאבים; כאשר קידומת המשאבים ריקה, מועדת קידומת הקישורים.
- `setHrefResolve(resolve)` מגדיר פונקציית פתרון קישורים מותאמת, בעלת חתימה `resolve(raw, is_img)`, כאשר `is_img` מבדיל בין כתובות תמונות. במידה ומחזירה מחרוזת שאינה ריקה, היא תועדף; במידה ומחזירה ערך ריק, יוחל שילוב קידומת.
- `setMathRender(render)` מזריק פונקציית הצגה למשוואות, בעלת חתימה `render(tex, display)`, כאשר `display` הוא true מוצגת משוואה ברמת בלוק. בחוסר הגדרה, מוחזר MathML ברירת המחדל.
- `setMathFont(url)` מציין את גיליון הסגנונות של הגופן שיוטען בהצגה אסינכרונית; מחרוזת ריקה מנטרלת את ההטענה.
- `parse(md_text = '')` מחזיר AST ברמת בלוק, `meta` ו-`has_math`. `mdBrief(md_text = '')` מחזיר `[title, body, meta]`. `render(md_text = '', opt?)` ו-`toHtml(md_text = '', opt?)` מחזירים `{ html, title, desc, toc_li, meta, has_math }`.

## תכונות

- מכונת מצבים טהורה המבוססת על תווים בלבד ללא ביטויים רגולריים, תואמת לדפדפנים, ל-Node ול-Bun
- תמיכה ב-Frontmatter (מזוהים רק `tag`, `date`, `author`, `publish`, כולם אופציונליים; `tag` תומך בכתיב `#a #b` או בכתיבת רשימה; דפים המסומנים `publish: false` מוצגים בתצוגה מקדימה כטיוטה במצב פיתוח ומדולגים בבנייה לפרסום; הכותרת נלקחת רק מה-H1 הראשון), טבלאות GFM, תיבות סימון למשימות, בלוקי ציטוט GitHub Alert, TOC עם עוגני כותרות
- סינון XSS איזומורפי מובנה המבוסס על מכונת מצבים (חוסם `javascript:`, `vbscript:`, `data:` שאינו תמונה וכן תגיות ואירועים מסוכנים)
- הבחנה אוטומטית בין מחיר כגון `$100` לנוסחאות בתוך טקסט כגון `$E=mc^2$` / `$$...$$`, וייבוא דינמי של `../math/_.js` לפי הצורך
