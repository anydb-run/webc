# @webc.site/compile

ספריית כלים לקומפילציה בצד הלקוח המבוססת על [oxc-parser](https://www.npmjs.com/package/oxc-parser) ו-[magic-string](https://www.npmjs.com/package/magic-string).

מבצעת שלוש משימות קומפילציה מרכזיות: כתיבה מחדש של קריאות `$i18n` בתוך רכיבים, אימות ואריזה של מפתחי תרגום בפורמט `.nt` לחבילות שפה דחוסות, וסריקת תלות במודולים יחסיים ובחבילות צד שלישי בקוד המקור.

## שימוש

הדוגמה לקוחה מ-[basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

```js
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nTransform } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/deps.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

const SRC =
  "import { $i18n } from '@webc.site/i18n'\n" +
  "import { $txt } from '@webc.site/web'\n" +
  "import helper from './helper.js'\n\n" +
  'export default (el, name) =>\n' +
  '  $i18n((hello) => {\n' +
  '    $txt(el, hello(name) + helper())\n' +
  '  })\n'

// ממירה פונקציות גישור של $i18n לגישה באמצעות אינדקסים במערך במצב הפקה, ומייצרת source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// מפיקה את נתיבי המודולים היחסיים ואת שמות חבילות ה-NPM מצד שלישי מהקוד המקור
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// מאמתת ובונה בנפרד חבילות שפה בפורמט Web ESM ו-Lynx JSON
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: שלום, $[name]\n'
  )
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/en/_.nt'),
    'hello: Hello, $[name]\n'
  )

  await checkNt({ dir_li: ['ui'], cwd: work_dir, from_lang: 'zh' })
  const web_res = await compileNt({
      dir_li: ['ui'],
      cwd: work_dir,
      from_lang: 'zh',
      target: 'web'
    }),
    lynx_res = await compileNt({
      dir_li: ['ui'],
      cwd: work_dir,
      from_lang: 'zh',
      target: 'lynx'
    })

  console.log(
    'web assets:',
    web_res.asset_li.map((a) => a.filename)
  )
  console.log(
    'lynx assets:',
    lynx_res.asset_li.map((a) => a.filename)
  )
} finally {
  rmSync(work_dir, { recursive: true, force: true })
}
```

## ממשק

### i18nTransform

מוצא כברירת מחדל מנקודת הכניסה של `@webc.site/compile`, עם החתימה `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- מחליפה ייבואים וקריאות של `$i18n` מ-`@webc.site/i18n` ב-`i18nReg` (במצב הפקה) או ב-`i18nDev` (במצב פיתוח)
- מאמתת שהגישור חייב להיות פונקציה חץ ושכל הפרמטרים שלו הם מזהים טהורים, ומשנה בבטחה את ייחוס הפרמטרים שלא הוסתרו בתוך שרשרת הטווחים (תומכת בהרחבת תכונות בקיצור אובייקטים, כגון `{ hello }` -> `{ hello: _l[0] }`)
- מחזירה `{ code, map, changed }`; אם לא בוצעו שינויים הנוגעים ל-`$i18n`, מחזירה `changed: false` כפי שהיה

### המרה ואריזה של רכיבים נפרדים

מוצא באותו אופן מנקודת הכניסה של `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: כותבת מחדש קריאות של `$i18n(...)` לקריאות ESM נפרדות בזמן ריצה באמצעות `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: משנה את ייבואי ה-`cssLoad` והייבואים היחסיים מ-`../` בתוצר של השלב הראשון למבנה של ספריית השורש לפרסום, מזריקה CSS דחוס וייחוסים מנוקדים ל-`./svg/<hash>.js`, ומפנה מחדש את `./i18n/<comp>/`

### כלים לנתיבי קבצים

מיובאים מ-`@webc.site/compile/fs.js`:

- `posNorm(path_str)`: ממירה באופן אחיד לנתיב עם מקשים ישרים של POSIX
- `realDir(path_str)`: מנרמלת ומנתחת את נתיב הספרייה האמיתי לאחר מעקב אחר קישורים סימליים
- `isDir(path_str)`: בודקת אם הנתיב קיים והוא ספרייה

### compileNt

מיובאים מ-`@webc.site/compile/nt.js`: סורקים את מפתחי `i18n/<שפה>/_.nt` בספרייה שצוינה ומתרגמים אותם לחבילות שפה באמצעות [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) ו-[@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- מקבלת תצורה `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }`
- תומכת ב-`target: 'web'` (מפיקה מערכים מיוצאים כברירת מחדל ב-ESM ומודולים של פונקציות חץ, עם הימנעות מינימלית מובנית מהתמרת HTML לפי הצורך) וב-`target: 'lynx'` (מפיקה מערכים של קטעי JSON דחוסים)
- במצב פיתוח מפיקה חבילה לרכיב יחיד לפי `<comp_key>/<lang>.js`; במצב הפקה מאגדת את כל הרכיבים לפי שפה ומשתמשת ב-12 הביטים הראשונים של SHA-256 ב-base64url כשם קובץ. מפתחים חסרים מוזנים אוטומטית באמצעות השפה המקורית ונרשמים ב-`diag_li`
- מחזירה `{ manifest, asset_li, diag_li }`

### checkNt

מיובאים מ-`@webc.site/compile/nt.js`: מבצעים בדיקה מוקדמת של המבנה הסטטי והתחביר:

- מקבלת תצורה `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- מחייבת שבכל ספריית שפה יהיה לכל היותר קובץ `_.nt` אחד, ששמות המפתחות יעמדו בכללי התחביר של מזהים ושערכיהם יהיו רק מחרוזות או מערכי מחרוזות, ובודקת את תקפות מקומות המשתנים של [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### importScan

מיובאים מ-`@webc.site/compile/deps.js`: `importScan(code, file_path = 'input.js')` מנתחת `import` סטטיים וכן `import()` דינמיים המופיעים כליטרלים:

- מחזירה `{ rel_li, pkg_li }`, מנקה אוטומטית כפילויות ומסננת את פרוטוקולי המערכת המובנים `node:` ו-`bun:`; משמש לניתוח רקורסיבי של תלותי רכיבים ולאיסוף שמות חבילות באמצעות `webc add`

### קודי שגיאה וקבועים

מיובאים מ-`@webc.site/compile/const.js`:

- קודי שגיאה מספריים: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- קבועי מצב ומטרה: `MODE_DEV`, `MODE_PROD`, `TARGET_WEB`, `TARGET_LYNX`, `IDENT_RE`
