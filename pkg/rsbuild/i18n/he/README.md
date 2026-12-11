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

`rsbuildConf(opts)` יוצרת אובייקט תצורה מלא של Rsbuild:

- אפשרויות כלליות: `cwd`, `entry`, `out_dir` (ברירת מחדל `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- אפשרויות פלט ועמוד: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`, נתיב זרימת האירועים `I18N_WATCH_PATH` (`'/_i18n_watch'`), וכן הפונקציות העוזרות `compDirFind` ו־`devLangLoad` – מיוצאים מנקודת הכניסה המוגדרת כברירת מחדל:

- רץ `stylCheck` לפני העברת `.styl`
- בעת המרת מודולי `.js` המכילים `$i18n`, המערכת מזהה את מסלול ה־`i18n/<from_lang>/_.nt` הקרוב ביותר כלפי מעלה (ומפסיקה אוטומטית בגבול ספריית `demo/`, כדי למנוע שימוש שגוי של קבצי הדגמה בתוכן של רכיב)
- במצב ייצור, מונחי החבילה הראשית עוברים קומפילציה דרך `manifest` ל־`i18nReg`, ואילו מונחי חבילת ההדגמה עוברים קומפילציה דרך `demo_manifest` ל־`i18nComp`; שרת הפיתוח כולל ממשק קומפילציה לפי דרישה ב־`/_i18n/<comp_key>/<lang>.js` ודחיפות SSE לצפייה בשינויים בקבצי `.nt`

### boot ו־runtimeMapBuild

מיבוא מ־`@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`：מנתח את הנתיב האמיתי של `@webc.site/i18n` ושל מזריק ה-CSS המובנה, ומחזיר במקביל את `alias` של Rsbuild ואת `dl_map` לשימוש בבניית `dl`
- `i18nBootCode(opts)`: יוצר את `langConf` המשותף ואת קוד האתחול לצפייה בפיתוח ב־`/_i18n_watch`

### stylCheck ו-stylCompile

מוגד מש-`@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: בודק האם בתוך כל הקבצים המתחילים ב-`/_.styl` קיימים כללי `@import`; כשנמצאת פניה בין-רכיבית, מעלה שגיאה מסוכמתת ומצביע על הצורך לייבא מ-`_.js`
- `stylCompile(code, file_path, compress = false)`: קודם רץ `stylCheck`, ואז תורגם למחרת CSS טהור באמצעות [Stylus](https://stylus-lang.com/)
