# math: המרה קלה של LaTeX ל-MathML מקורי וטעינת פונטים לפי דרישה

מפרש נוסחאות מתמטיקה ב-LaTeX ומתרגם אותן ל-MathML מקורי, המיושם ב-JS טהורה ללא תלות חיצונית. כולל פונט Latin Modern Math WOFF2 מאוחסן עצמאית וכלי הזרקה לפי דרישה.

## שימוש

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// הזרקה צד-לקוח של @font-face וסגנונות טיפוגרפיה לפי דרישה
mathFontEnsure()

// ביצירת אתרים סטטיים (SSG) – הזרקת תגיות בכותרת רק בדפים המכילים נוסחאות
const head_tags = mathHeadHtml('/font/math.woff2')
```

## תכונות

- הפלט של הניתוח הלקסיקלי ושל ה-AST כולל תגיות `<math>`, `semantics` ו-`<annotation encoding="application/x-tex">` מקוריות
- תמיכה בחזקות ותת-כתובות, שברים, שורשים, מטריצות, `cases`, `align`, אותיות יווניות ואופרטורי אינפיונט
- פונט מאוחסן עצמאית `font/math.woff2` (Latin Modern Math), הנטען דינמית לפי דרישה יחד עם `ui/markdown`; דפים ללא נוסחאות אינם גורמים לשום עלות פונט או סקריפט
