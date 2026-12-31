# math: המרה קלה של LaTeX ל-MathML מקורי וטעינת פונטים לפי דרישה

באמצעות JS טהור, ממיר נוסחאות LaTeX ל-MathML מקורי. משתף את סריקת התווים, זיווג הסוגריים ולוגיקת ההימלטות של [scan](../../../scan/i18n/zh/README.md) עם [Markdown](../../../markdown/i18n/zh/README.md), ללא תלות במפרש צד שלישי.

## נקודות שילוב מרכזיות

הקריאה המינימלית `mathml(tex)` מחזירה מחרוזת HTML של נוסחה בתוך השורה. אם נדרשת שורה נפרדת, העבירו `true` כפרמטר השני. בצד הדפדן ניתן להשתמש ב-`mathFontEnsure(url)` לטעינת גופנים; בדפים סטטיים השתמשו ב-`mathHeadHtml(url)` ליצירת תוכן הראש.

## שימוש

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// ביצירת אתרים סטטיים (SSG) מוזרקות תגיות ראש רק בדפים המכילים נוסחאות, בהתאם לתצורת site.nt math.font
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## תכונות

- מנתח ומפיק כל ביטוי ברמת העליון בנפרד, תוך שמירת קוד המקור של הנוסחה בתוך `<annotation encoding="application/x-tex">`
- תמיכה בחזקות ותת-כתובות, שברים, שורשים, מטריצות, `cases`, `align`, אותיות יווניות ואופרטורי אינפיונט
- בעת ייבוא המודול, `18s@0.2.26/m.css` נטען אוטומטית באופן דינמי. האתר יכול להחליף את התצורה באמצעות `math.font` בתוך `site.nt`; דפים ללא נוסחאות אינם נשנים בעלות גופנים או סקריפט כלל.

## פרמטרים וייצוא

- הייצוא המוגדר כברירת מחדל הוא `mathml(tex, block = false)`: `tex` הוא קוד המקור של LaTeX, וכאשר `block` הוא אמת נוסף `display="block"`; הפונקציה מחזירה מחרוזת MathML מקורית.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: מזריקה לדף את גיליון הסגנונות של הגופנים ואת כללי השבץ הבסיסיים. אם `doc` אינו מצוין, מחזירה `false`. הזרקה ראשונה מחזירה `true`; אם הקישור כבר קיים או קיים סגנון בעל תוכן זהה, מחזירה `false`. העברת `css_url` שונה מעדכנת את כתובת הקישור הקיימת.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: יוצר מחרוזות של `<link data-webc-math>` ו-`<style data-webc-math>` מוטמך המיועדות לראש הדף הסטטי.
- יוצאים את הקבועים `MATH_CSS`, `MATH_CSS_URL` ו-`MATH_FONT_FAMILY`, המספקים בהתאמה את כללי השבץ הבסיסיים, את כתובת הגופן ברירת המחדל ואת שם משפחת הגופן `m`.
