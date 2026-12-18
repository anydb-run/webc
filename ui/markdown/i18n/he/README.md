# מפרש Markdown מבוסס מכונת מצבים ללא ביטויים רגולריים

מפרש CommonMark / GFM / Frontmatter / Math Markdown ומקדם ל-HTML, המיושם כמכונת מצבים ב-JS טהור; קוד הניתוח המרכזי ללא ביטויים רגולריים, עם סינון אבטחת HTML איזומורפי מובנה וייבוא דינמי של `ui/math` להצגת נוסחאות לפי הצורך.

## שימוש

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// הצגה אסינכרונית: טעינה דינמית של ui/math ופונט WOFF2 רק לאחר זיהוי נוסחאות מתמטיות
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// ניתוח והצגה סינכרוניים
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## תכונות

- מכונת מצבים טהורה המבוססת על תווים בלבד ללא ביטויים רגולריים, תואמת לדפדפנים, ל-Node ול-Bun
- תמיכה ב-Frontmatter (מזהה רק `tag`, `date`, `author`, `publish` — כולם אופציונליים; `tag: #a #b` או כרשימה; עמודים עם `publish: false` יודלגו לחלוטין בבנייה; הכותרת היא רק ה-H1 הראשון), טבלאות GFM, תיבות סימון למשימות, בלוקי ציטוט של GitHub Alert ו-TOC עם עוגנים לכותרות
- סינון XSS איזומורפי מובנה המבוסס על מכונת מצבים (חוסם `javascript:`, `vbscript:`, `data:` שאינו תמונה וכן תגיות ואירועים מסוכנים)
- הבחנה אוטומטית בין מחיר כגון `$100` לנוסחאות בתוך טקסט כגון `$E=mc^2$` / `$$...$$`, וייבוא דינמי של `../math/_.js` לפי הצורך
