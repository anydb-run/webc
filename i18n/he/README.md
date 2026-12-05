# webc

מערכת רכיבים פונקציונליים ללא פריימורק ושרשרת כלים לבנייה המשחזת את Web ו-Lynx.

כל רכיב מאוחסן בתיקיה עצמאית המכילה קוד מקור, סגנונות, פריטים רב-לשוניים ונקודת כניסה לתיאור; שלב הבנייה תומך ביצוא מוצר ESM נייטי ללא תלויות npm, ניתן להורדה ושינוי ישירים או ל-`import` מ-URL מקוון.

מבוסס על [oxc-parser](https://www.npmjs.com/package/oxc-parser) המשכתב בשלב הקומפילציה את קריאות `$i18n` לשיטת קריאה לפי סידור מיקום במאגר השפה; רענון נחלים במקום בחלפת שפה ללא טעינה מחדש של הדף.

בשלב ההתפתחות, פריטים נטענים לפי דרישה לכל רכיב ותומך עדכון חם; חבילות פרסום עצמאיות מטענות את השפה המתאימה לפי דרישה לכל רכיב; בניית אתר שלם מיזגה לפי שפה לקבצי content-hash, עם אפשרות העלאה לאחסון אובייקטים או כתיבה לתיקיה מקומית.

## התקנה

התקנה גלובלית של כלי שורת הפקודה (דורש התקנת [Bun](https://bun.sh/) תחילה):

```sh
bun i -g @webc.site/cli
```

## שימוש

יצירת רכיב, הפקת תצוגת תצוגה, בנייה בשתי שלבים של חבילת רכיבים עצמאית והורדה לפרויקט הצרכן:

```sh
# יצירת שרבוניות לרכיב חדש
webc new Alert

# הפעלת תצוגת כל הרכיבים
webc dev

# הפעלת ניסוי מבודד לרכיב יחיד (באפשרות לפתיחת זרם ניסוי Lynx)
webc dev Copy --lynx

# שלב א': בניית רכיב קריא ללא תלויות npm להורדה ל-dist/dl
webc dl

# שלב ב': בניית חבילה דו-שכבתית להפניה מקוונת מ-URL ולפרסום npm מ-dist/dl ל-dist/pub
webc pub

# הורדת רכיבים ותלויותיהם ללא npm מ-CDN או תיקיה מקומית ל-src/ui (ללא שינוי ב-package.json)
webc add Copy Toast -o src/ui

# בניית מקורות ייצור לאתר שלם ומאגרי שפה לפי content-hash
webc build --target all
```

ניתן גם לייבא ישירות את מוצר השלב השני דרך URL מקוון בדפדפן או בקוד front-end:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## מבנה החבילות

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): כלי שורת פקודה המשלב שרבוניות, ניסוי, תרגום, בנייה בשתי שלבים, הורדה ללא npm ותהליך אריזת אתר שלם
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): מקדמ תרגום AST מופשט ל-`$i18n`, סורק תלויות יבוא ומאימת קומפילציה של מאגרי שפה `.nt`
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): ניהול מצב רב-לשוני, בוס גלובלי בין-משקופים, שידור בין-לשוניות ונטען runtime דו-קצה
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): תוסף [Rsbuild](https://rsbuild.dev/) לאיחוד הגדרות בנייה של Web ו-[Lynx](https://lynxjs.org/) ו-מידיאטור תצוגת אתר
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): פרימיטיבי פעולות צמחים נייטיים בדפדפן, זריקת סגנונות, קישור אירועים, לוח גזירה ופסי גלילה וירטואליים
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): פרימיטיבי צמחים מיושרים דו-קצה מבוסס Lynx Element PAPI ו־גשר דו-שורד ראשי/עורכי
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): קונטיינר ערכים ריאקטיבי מינימליסטי לפונקציות טהורות ופרימיטיבי מנוי מובנה

## תיקיית רכיבים

כל רכיב ממוקם תחת `ui/<שם_רכיב>/` ומכיל בתוכו את כל משאבי ה-runtime והתיעוד:

- `_.js`: כניסה ראשית לרכיב, מייצאת פונקציית צירוף `(dom, ...args) => unmount`
- `_.styl`: סגנונות [Stylus](https://stylus-lang.com/), כתובים בטווח שם המעמד השורש של הרכיב, ללא `@import` בין-רכיבים
- `i18n/<שפה>/_.nt`: פריטים key-value במבנה שטוח ברמה יחידה, תומך הצמדה תבניות [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
- `i18n/<שפה>/README.md`: מסמך תיאור הרכיב, כותרת השורה הראשונה משמשת לאינדקס תקצירי בתצוגת האתר
- `demo/`: נקודת תצוגה עצמאית, מותעמת אוטומטית בבניית חבילת הורדה עצמאית

## רכיבים מובנים

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): כרטיס קונטיינר עם תגית ותיאור רב-שורות
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): כפתור העתקה חד-לחיצה עם הצגת מצב ואיפוס אוטומטי
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): בוחר שפה רב-לשוני מתחלף
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): קונטיינר פסי גלילה רפים מותאמים אישית בין-פלטפורמות
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): פאנל כרטיסיות החלפת מצב
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): התראה קלה בחלק העליון, תומך סגירה אוטומטית, החלפה בתור וסגירה בלחיצת Esc

## הגדרות תרגום

ביצוע `webc tran` או העברת `--tran` בפקודת הבנייה, מתרגם פריטים `.nt` ומסמכים דרך [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

דוגמת `i18n.nt` בשורש המאגר:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: wild-card לתיקיות סריקת תרגום
- `from`: קוד שפת המקור
- `to`: רשימת קודי שפות יעד; כאשר מושמט, מתרגם לכל השפות המובנות בכלי

תיאור ממשקי כל חבילת משנה ורשימת פרמטרים מלאה לשורת הפקודה ראו בתיעוד [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli).
