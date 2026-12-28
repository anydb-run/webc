# @webc.site/compile

שימוש ב-OXC לניתוח JS, ב-eslint-scope לזיהוי קשרי ייבוא, וב-MagicString לשינוי קוד המקור וליצירת מפות מקור.

מבצעת שלוש משימות קומפילציה מרכזיות: כתיבה מחדש של קריאות `$i18n` בתוך רכיבים, אימות ואריזה של מפתחי תרגום בפורמט `.nt` לחבילות שפה דחוסות, וסריקת תלות במודולים יחסיים ובחבילות צד שלישי בקוד המקור.

## שימוש

הדוגמה לקוחה מ-[basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

```js
import { mkdirSync, mkdtempDisposableSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nFile } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/dep_li.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-compile-'))
const cwd = tmp.path,
  dir = join(cwd, 'ui/Demo'),
  file = join(dir, '_.js'),
  src =
    "import { $i18n } from '../$i18n/_.js'\n" +
    'export default (el, name) => $i18n(hello => { el.textContent = hello(name) })'

for (const [lang, text] of [
  ['zh', 'שלום,'],
  ['en', 'Hello, ']
]) {
  const folder = join(dir, 'i18n', lang)
  mkdirSync(folder, { recursive: true })
  writeFileSync(join(folder, '_.nt'), 'hello: ' + text + '$[name]\n')
}

await checkNt(['ui'], cwd)
const { manifest, asset_li } = await compileNt(['ui'], { cwd }),
  { code } = await i18nFile(src, file, cwd, 'zh', { mode: 'prod', manifest })

console.log(code, importScan(code, file))
console.log(asset_li.map(({ filename }) => filename))
```

## ממשק

### i18nFile

מיובא מ-`@webc.site/compile`. המתרגם מזהה את `$i18n` שמיובא באופן יחסי מ-`$i18n/_.js`, ותומך בכינויים לייבוא. פרמטרים או משתנים מקומיים בעלי אותו שם בתוך פונקציות פנימיות נשמרים כפי שהם. ניתן לקרוא למאקרו ישירות בלבד, והוא מקבל פונקציית חץ אחת. הקצאת המאקרו למשתנה אחר, העברת מספר ארגומנטים או שימוש בפרמטרים מפורקים תפעיל את `ERR_MACRO_ARG`. שמות הפרמטרים חייבים להופיע במילון המקור.

- `i18nFile(code, file_path, root, from_lang, options)` — ה-`code` הוא קוד המקור של המודול, ה-`file_path` הוא הנתיב המוחלט של המודול, ה-`root` הוא ספריית השורש של הרכיב, וה-`from_lang` הוא השפה המקורית. ה-`options` כולל את `mode`, `manifest` ו-`demo_manifest`. ה-`mode` יכול להיות `dev`, `prod` או `comp`, והשניים האחרונים הם רשימות ש-`compileNt` יצר. כאשר אין מאקרו מיובא, הפונקציה מחזירה `undefined`, והקורא שומר את הטקסט המקורי. לאחר התאמה למאקרו היא מחזירה `{ code, map }`. במצב רכיב עצמאי `comp` לא נוצרת מפת מקור, ולכן `map` הוא `null`.
- המתרגם מחפש את מילון המקור כלפי מעלה מהמודול הנוכחי, עד `demo/` או עד שורש הפרויקט. נקודת הכניסה של הרכיב ומודולי העזר בתת-הספריות כפופים לאותו כלל.
- במצב פיתוח `dev` נעשה שימוש ישיר במילון המקור כדי לאמת שמות מפתחות ולפרק לפי שמות המפתחות, ונעשה ייבוא אוטומטי של `i18nDev` מ-`$i18n/dev.js`. בעדכון חם ניתן לשנות את סדר הפריטים. `devLangCode` מתרגם רק את הרכיב והשפה שנקבעו.
- במצב ייצור הפונקציה החוזרת מפורקת לפי האינדקסים המספריים של מילון המקור. אם האינדקס של `copy` הוא 0 ושל `failed` הוא 2, הפונקציה החוזרת `(failed, copy) => …` תתורגם ל-`({2:failed,0:copy}) => …`.
- במצב ייצור `prod` נוצר `i18nReg` לפי `manifest`, ו-`i18nDemo` נוצר לפי `demo_manifest` עבור הדגמות מקוונות. במצב רכיב עצמאי `comp` נעשה שימוש ב-`i18nComp(import.meta.url, …)` כדי לאתר את חבילת השפה של הרכיב עצמו.

פונקציות עזר לתיאום שפות המיובאות מ-`@webc.site/compile/intl/compile.js`:

- `devLangCode(comp_dir, from_lang, lang)`: קוראת את מילון המקור של הרכיב ואת הפריטים בשפה המצוינת, ומחזירה את קוד המודול של חבילת השפה במצב פיתוח. כאשר השפה היעדית חסרה, נעשה שימוש חזרה בשפה המקורית.
- `compRead(dir, from_lang)`: קוראת את כל השפות של הרכיב ומחזירה `{ keys, lang_li, fb_li, lang_map }`. כאשר אין מילון מקור, היא מחזירה `undefined`. ה-`keys` הוא מיפוי משמות המפתחות לאינדקסים מספריים, וה-`lang_map` הוא מיפוי משפות לאובייקטים של מילונים.

### פרסום רכיבים עצמאיים

`webc dl` קוראת ישירות את המילונים של כל רכיב ומוצרת מחדש את חבילות השפה באמצעות `compAssets`, כדי להימנע מסריקה רקורסיבית ומשילוב פריטים מתת-ספריות.

מיובא מ-`@webc.site/compile/pub.js` את `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])`. ה-`code` הוא קוד המקור של המודול המיועד לפרסום, ה-`comp` הוא שם הרכיב — כאשר הוא מושמט, המודול נחשב לבלוק משותף, ה-`min_css` הוא טקסט הסגנון שמוחדר לקריאת `cssLoad`, וה-`svg_hash_li` היא רשימת ערכי ה-Hash של SVGים משותפים שיש לייבא בראש המודול. הפונקציה מחזירה מחרוזת קוד מקור שעברה שינוי: היא משנה נתיבים יחסיים מגרסת ההורדה לנתיבי CDN, מחדירה CSS ו-SVGים משותפים, ומכוונת את קריאת `i18nComp` המיובאת ל-`./i18n/<comp>/`.

הגדרת ברירת המחדל הגלובלית של הרכיב ממוקמת בקובץ `default.js` באותה ספרייה. `webc dl` שומר על קוד המקור הניתן לעריכה ויוצר רשימת תלויות; `webc pub` מפרסם את נקודת הכניסה כ־`שם_הרכיב.default.js` ומשכתב באופן סנכרוני את הייבואים היחסיים ל־`./_.js` ולרכיבים אחרים.

### כלי עזר לקבצים ולסוגים

מיובאים מ-`@webc.site/compile/fs.js`:

- `posNorm(path_str)`: המרה אחידה לנתיב POSIX עם קווים צדיים; מחרוזת ריקה מחזירה `'.'`.
- `realDir(path_str)`: פירור נתיב התיקייה האמיתי לאחר פירוק קישורים סמליים; אם הנתיב אינו קיים, מוחזר הנתיב המוחלט הפורור.
- `isDir(path_str)`: בדיקה אם הנתיב קיים ושהוא תיקייה.
- `isPathIn(parent, child)`: בדיקה אם `child` נמצא בתוך `parent` או זהה לו.
- `dirClean(dir)`: מחיקה רקורסיבית של התיקייה ויצירה מחדש כתיקייה ריקה.
- `fileCopy(src, dst)`: יצירת תיקיית האם של היעד והעתקת הקובץ.
- `sha(input, len = 12, enc = 'base64url')`: חישוב סיכום SHA-256 מקוצץ.
- `csvSplit(li = [])`: פירוק רשימת פרמטרים מופרדים בפסיק, עם הסרת כפילויות וריקים.
- `pkgVerRead(dir, fallback = '0.1.0')`: קריאת גרסת `package.json` מתוך התיקייה שצוינה.

מתוך `@webc.site/compile/escape.js` נייצאים `attrEsc(val)`, `htmlEsc(val)` ו־`xmlEsc(val)`, המשמשים בהתאמה ל־escape של ערך שויכות, טקסט HTML וטקסט XML. השלושה מבצעים escape של `&`, `<`, `>` ו־`"`, כאשר שניים האחרונים מעבירים את הגרש הבודד ל־`&#39;` ול־`&apos;` בהתאמה.

ייבאו את פונקציות זיהוי הסוג `isStr(val)`, `isArr(val)`, `isBuf(val)` ו־`isObj(val)` מ־`@webc.site/compile/type.js`. הן קובעות סוגים בסיסיים לפי הקונסטרוקטור, ללא שימוש ב־`typeof` או בבדיקות cross-realm.

### כלים לסריקה ול־AST

מתוך `@webc.site/compile/scan.js` נייצאים:

- `dirSubList(dir)`: החזרת רשימת שמות תיקיות משנה בתיקייה, מיוסדות לפי שם, עם התעלמות מפרטים החל בנקודה.
- `walkFiles(dir, skip_name = '')`: החזרה רקורסיבית של כל נתיבי הקבצים בתיקייה, עם אפשרות לדלג על פרט עליון בשם שצוין.
- `compScan(ui_root)`: סורק ספריות רכיבים המכילות קבצי `_.js` או `_.styl`, ומחזיר רשימה של `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }`.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`: משלב קודי שפה מרכיבים ומספריות נוספות, ומחזיר רשימה ממוינת ונטולת כפילויות. ניתן להעביר ל־`comp_li` תוצאות קיימות של `compScan` לחידוש שימוש.

ייבוא מ־`@webc.site/compile/ast.js`:

- `jsParse(code, file_path = 'input.js', range = false)`: מפרס קוד ESM באמצעות oxc ומחזיר את AST של התוכנית. בשגיאת תחביר – זורק `[ERR_MACRO_ARG, file_path, message]`.
- `astVisit(program, handlers)`: עובר על ה־AST באמצעות `Visitor` של oxc; `handlers` הוא אובייקט שנקודות המפתח שלו הן סוגי הצומת.

### compileNt

ייבוא מ־`@webc.site/compile/nt.js` את `compileNt` ואת `checkNt`. רשימת הספריות מועברת כפרמטר הראשון. כל קריאה קוראת את התצורה בנפרד, כך שהרכבה במקביל אפשרית.

`await compileNt(dir_li, options)` סורק פריטי מילון תחת `i18n/<שפה>/_.nt` בספריות שצוינות ומרכיב אותם לחבילות שפה באמצעות [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) ו־[@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- ניתן להשמיט את `options`. ברירת המחדל של `cwd` היא ספריית העבודה הנוכחית, של `from_lang` – `zh`, של `mode` – `prod`, של `suffix` – `.js`.
- `accept(dir)` קובע האם לסרוק לפני כניסה לתיקייה. העברת `dict_map` מאפשרת שמירת מילונים שעובדו לפי תיקייה, לניצול חוזר באותה בנייה. האתר שם משאבים לפי הבייטים הסופיים; הגדרת `suffix: null` מדללת על חישוב ה־hash של שמות הקבצים האמצעיים.
- ברירת המחדל – לדלג על הדגמות. יש להשתמש ב־`include_demo: true` כדי לכלול דגמות, או ב־`demo_only: true` כדי להרכיב דגמות בלבד. בהרכבת דגמות בלבד מותר שאין מילון דגמות, ומוחזרים רשימת רכיבים ריקה ורשימת משאבים ריקה. במצבים אחרים, אם מילון המקור לא נמצא – שגיאה.
- הפלט הוא מודולי ESM עם escape HTML מובנה לפי הצורך. כל פריט ב־`manifest` כולל את מזהה הרכיב `id`, את המיפוי משמות המפתחות לאינדקסים `keys` ואת רשימת השפות `lang_li`. המילון שומר את כל מפתחות שפת המקור ומסדר אותם לפי סדר קובץ המקור.
- `dev` מייצר לכל רכיב אובייקט של שמות מפתחות, ותומך בהוספה ובעריכת סדר ערכים בעדכון חם. `comp` מייצר לרכיב עצמאי ולהדגמה מקוונת מערך הנקרא לפי אינדקס. נתיב הקובץ בשני המקרים הוא `<comp_key>/<lang>.js`.
- `prod` מאגד לפי שפה את המערך של הרכיב הראשי ומשתמש ב־12 התווים הראשונים של גיבוב SHA-256 ב־base64url כשם קובץ; ערכים חסרים ממולאו אוטומטית משפת המקור ונרשמים ב־`diag_li`
- מחזירה `{ manifest, asset_li, diag_li }`

### checkNt

`await checkNt(dir_li, cwd, from_lang)` בודק את מילוני הרכיבים והדגמות. בהשמטת ספריית העבודה נעשה שימוש בספריה הנוכחית. בהשמטת שפת המקור נבדקות כל השפות; בציון שפה מסוימת – נבדקת רק אותה.

- מחייבת שבכל ספריית שפה יהיה לכל היותר קובץ `_.nt` אחד, ששמות המפתחות יעמדו בכללי התחביר של מזהים ושערכיהם יהיו רק מחרוזות או מערכי מחרוזות, ובודקת את תקפות מקומות המשתנים של [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### סריקת תלויות ובדיקה

מייבא מ־`@webc.site/compile/dep_li.js`：

- `specScan(code, file_path)` מחזיר נתיב יחסי, שם מודול מלא, האם קיימים יצואים והאם קיים יצוא ברירת מחדל, ומזהה יבואים סטטיים, יצואים חוזרים ויבואים דינמיים המשתמשים במחרוזות או בתבניות ללא הרחבה.
- `importScan(code, file_path = 'input.js')`: ניתוח `import` סטטי וכן `import()` דינמי מופיע כליטרל; החזרה `{ rel_li, pkg_li }`, עם סילוק כפילויות וסינון אוטומטי של פרוטוקולים מובנים `node:` ו-`bun:`

מיבאים את `depGraph` ואת `depWalk` מ־`@webc.site/compile/source.js`.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` מפרט את ספריית השורש של הרכיבים המקומיים והחיצוניים. `alias_root` היא הספרייה עליה מצביע `@webc.site/ui/`. קישורים רכים שומרים על נתיבי ההיגיון בתוך הפרויקט.
- `scan(file)` מנתח כל קובץ פעם אחת בלבד בכל בנייה, שומר על מידע היבוא והייצוא, ומשחרר את עץ התחביר. `expand(spec, follow)` יכול להוסיף קבצים התואמים מודולים וירטואליים ואליאסים של מסגרות.
- `dependencies(dir, demo = false, entry_li = [])` סורק את הספרייה ונקודות הכניסה הנוספות, ומחזיר מיפוי מספרייות הרכיבים אל נתיבי ביניים. ברירת המחדל היא לדלג על ספריי הדגמה; קבצי הדגמה שיוובאו במפורש עדיין נכללים בבדיקה.
- `depWalk` קורא ל־`check(dir, chain)` בהגעה לכל ספרייה חדשה. התוצאות מסודרות כך שהתלויות קודמות. הסריקה כוללת ייבואים סטטיים, ייצואים חוזרים, ייבואים דינמיים, כתובות משאבים, סגנונות והכללות בתבניות. ייבואים דינמיים שאינם ליטרלים חייבים להיות מסומנים במפורש כטעינה בזמן הרצה.

### כלי משאבי SVG

- `@webc.site/compile/svgDataUrl.js` מייצא כברירת מחדל את `svgDataUrl(source)`: דוחס רווחים ומרכאות ב־SVG פשוט, ומחזיר כתובת `data:image/svg+xml,` שניתן לכתוב ישירות ב־CSS. כשמכיל טקסט, CDATA או מרכאות מעורבות, שומר על המבנה המקורי.
- `@webc.site/compile/svgShare.js` מייצא כברירת מחדל את `svgShare(css_map, share)`: `css_map` הוא מיפוי ממפתחות משאבים לטקסט CSS; `share(hash, definition, owner_set)` מקבל את ההאש של הגדרת SVG משותפת, את הגדרת המשתנה `--w_<hash>` ואת קבוצת מפתחות המשאבים. משאב בודד בשימוש חוזר נשאר בגיליון הסגנונות שלו; הגדרות משותפות למספר משאבים מועברות לקולבאק. הפונקציה משנה את `css_map` במקום.

### קודי שגיאה וקבועים

מיובאים מ-`@webc.site/compile/const.js`:

- קודי שגיאה מספריים: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- קבועי מצב: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`
