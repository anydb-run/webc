# @webc.site/rsbuild

תוסף קומפילציה, בודק סגנונות ויוצר קוד אתחול ציבורי של [Rsbuild](https://rsbuild.dev/) המיועד ל־webc.

אחראי להצמדת קומפילציית Stylus ובדיקת אילוצי סגנון בין רכיבים, לשינוי מאקרו `$i18n` בהתאם לגבולות רכיב/הדגמה, לספק חבילות שפה לפי דרישה במהלך הפיתוח וממשק SSE לרענון חם, וכן ליצור מיפוי נתיבי זמן־ריצה וקוד אתחול.

## שימוש

הדגמה מתוך [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// יצירת תצורה עם תוספי קומפילציה של WebC Stylus ו־$i18n
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// אימות כללי סגנון רכיבי (אין @import בין-רכיבי בתוך _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## ממשקים

### rsbuildConf

`rsbuildConf(opts = {})` יוצר אובייקט הגדרה מלא של Rsbuild:

- `cwd`: תיקיית השורש של הפרויקט, ברירת המחדל `process.cwd()`.
- `entry`: אובייקט נקודת הכניסה של Rsbuild, למשל `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: תיקיית הפלט, יחסית ל־`cwd`, ברירת המחדל `'dist'`.
- `html_template`: נתיב תבנית הדף, נהנה רק כשתוסף ה־HTML אינו מבוטל.
- `asset_prefix`: קידומת כתובת המשאבים; כשנדחה, נעשה שימוש בערך ברירת המחדל של Rsbuild.
- `clean_dist`: האם לנקות את תיקיית הפלט לפני הבנייה; פעיל כברירת מחדל במצב ייצור.
- `flat_hash`: כשמוגדר ל־`true`, שותל משאבים במבנה שטוח בתיקיית השורש של הפלט, תוך שימוש בהאש תוכן של 12 תווים ובסיומת המוגדרת ע"י `flat_ext_li`. תצוגת הדגמה ובניית האתר משתמשים במצב זה.
- `single_bundle`: כשמוגדר ל־`true`, מסיג חסימות קוד אסינכרוניות, משתל סגנונים וממיר משאבים כמו תמונות ל־Data URL, ויוצר חבילה יחידה לשימוש offline.
- `imports`: מיפוי תלויות חיצוניות; המפתחות הם שמות מודולים או קידומות המסתיימות ב־`/`; ייבואים התואמים נשמרים כייבואים חיצוניים של ESM נייטיבי.
- `flat_ext_li`: רשימת הסיומות `[js, css, font, svg, png]` במצב `flat_hash`; ברירת המחדל `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`: שפת המקור; ברירת המחדל `zh`.
- `is_prod`: האם להפעיל מצב ייצור; ברירת המחדל `false`. כשפעיל, מגדיר `mode: 'production'` ומעביר זאת לתוספים.
- `manifest` ו־`demo_manifest`: רשימות חבילות שפה במצב ייצור, המשמשות ליצירת `i18nReg` ו־`i18nDemo`.
- `define`: טבלת החלפת קבועים בשלב הקומפילציה.
- `disable_html`: כשמוגדר ל־`true`, מסיג את תוסף ה־HTML.
- `emit_manifest`: כשמוגדר ל־`true`, מייצר את קובץ הרשימה של Rsbuild.
- `onI18n`: פונקציית callback לעדכון המילון `onI18n(comp_key)`; כשנדחה, מרענן באמצעות שידור SSE.
- `extra_plugins`: רשימת תוספי Rsbuild הנוספים אחרי תוספי WebC.
- `extra_alias`: שמות נרדפים של נתיבים הנוספים אחרי שמות הנרדפים של הרצון, שניתן באמצעותם להחליף מיפויים מובנים.

ההגדרה משתמסת תמיד בסביבת `web`; בעת ניטור, מתעלמת מ־`.git`, מ־`node_modules` ומתיקיות `i18n` בכל רמה.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` מיוצא מנקודת הכניסה המוגדרת כברירת מחדל; כל השדות נדחים, `cwd` ברירת המחדל `process.cwd()`, `from_lang` ברירת המחדל `zh`, `is_prod` ברירת המחדל `false`, הרשימות ברירת המחדל אובייקט ריק.

קידומת הבקשה לפיתוח `DEV_I18N_PREFIX` ומסלול זרם האירועים `I18N_WATCH_PATH` מיוצאים מ־`@webc.site/rsbuild/const.js`, ערכיהם `/_i18n/` ו־`/_i18n_watch` בהתאמה. התנהגות התוסף כוללת:

- `stylCheck` מופעל לפני המרת `.styl`, ואז מבוצעת קומפילציה באמצעות `@1-/stylus`.
- ממיר תבניות `.pug` למודול עדכון DOM בצד הדפדפן.
- באמצעות `i18nFile` של `@webc.site/compile`, ממיר מודולים המייבאים את המאקרו `$i18n`, מאתר את `i18n/<from_lang>/_.nt` הקרובה ביותר כלפי מעלה, וחותך אוטומטית בגבול תיקיית `demo/`, כדי למנוע שימוש שגוי במונחי גוף הרכיב מתוך קבצי הדמו.
- במצב ייצור, מונחי החבילה הראשית עוברים דרך `manifest` ומעוברים ל־`i18nReg`; חבילת הדמו עוברת דרך `demo_manifest` ומעוברת ל־`i18nDemo`.
- שרת הפיתוח מספק ממשק קומפילציה לפי דרישה ב־`/_i18n/<comp_key>/<lang>.js` ושידור SSE ב־`/_i18n_watch`. לאחר ניטור שינויים בקבצי `.nt`, נקראת `onI18n(comp_key)`; כשנדחה, מופץ שידור לקליינטים של SSE.

### boot ו־runtimeMapBuild

מיבוא מ־`@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: מאתר את הנתיבים האמיתיים של `@webc.site/rsbuild/css.js` ו־`@webc.site/pugc/rt.js`, ומחזיר `{ alias, dl_map }`. `alias` משמש את Rsbuild לאימות ייבואים בשימוש; `dl_map` מציב שם מודול ל־`[שם קובץ הורדה, נתיב מוחלט]`.
- `i18nBootCode(opts)`: מייצר מחרוזת קוד הבראה לשפה. `opts` תומך בשדות הבאים:
  - `ui_root`: תיקיית הרכיבים, משמשת לאיתור `ui/$i18n/_.js`.
  - `lang_li`: רשימת השפות הזמינות.
  - `from_lang`: שפת המקור; ברירת המחדל מחרוזת ריקה.
  - `lang_expr`: מחרוזת הביטוי המועברת כשפה הראשונית; כשנדחה, נקבעת על ידי ה־runtime.
  - `lang_hash_li`: רשימת האשים של חבילות השפה באתר; כשמועברת, מיוצרת קריאת `setPacks(lang_base, lang_hash_li)`.
  - `lang_base`: קידומת חבילות השפה; ברירת המחדל `'/'`.
  - `dev_watch`: כשמוגדר ל־`true`, מייבא `devWatch` מ־`$i18n/dev.js` ומתחבר לזרם אירועי עדכון חם.

### stylCheck ו-stylCompile

מוגד מש-`@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: בודק האם מופיעים כללי `@import` בקבצים הסווגים ב־`/_.styl`; בזיהוי הפניה בין־רכיבית, מרים שגיאה מבנית `[10, message]` ומצביע על צורך בייבוא דרך `_.js`.
- `stylCompile(code, file_path)`: מריץ תחילה `stylCheck`, ואז מבצע קומפילציה באמצעות `@1-/stylus` למחרוזת CSS המשמרת קינון נייטיבי. תצוגת פיתוח, בניית האתר והפצת רכיבים משתפים את נקודת הכניסה הזו.

### הזרקת סגנונים וזרם אירועים

- `css(txt, root = globalThis.document)`：נמגר מ־`@webc.site/rsbuild/css.js`. מזריק את טקסט הסגנון למסמך או ל־Shadow Root שצוין, מסיר כפילויות לפי המכולה, ומחזיר את ה־`CSSStyleSheet` או את אלמנט ה־`<style>` שהוזרק; במקרה של כפילות או ערך בלתי תקף מחזיר `null`.
- `cssLoad(url, doc = globalThis.document)`：מזריק למסמך קישור לגיליון סגנון המצביע על `url`, מסיר כפילויות לפי הכתובת ומחזיר את אלמנט ה־`<link>` או `null`.
- `sseHub()`：נמגר מ־`@webc.site/rsbuild/sse.js`, מחזיר `{ serve, broadcast, close }`. `serve(req, res)` לוקח שליטה בתגובת ה־SSE, `broadcast(data = 'reload')` משדר הודעה לכל הלקוחות, ו־`close()` מסיים את החיבור ומנקה את כל הלקוחות.
