# קומפילציה איזומורפית של Pug ועדכון DOM אינקרמנטלי

מקמפל תבניות Pug לפונקציית הדמית HTML בצד השרת ולמודול לעדכון DOM ברמת פרטים בצד הדפדפן. התוצר הדפדפני אינו כולל מנתח Pug, אלא תלוי רק בזמן-הפעולה הקל.

## שימוש

הדגמה לקוחה מ-[basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// אותה תבנית Pug מייצרת בו-זמנית HTML לצד השרת ומודול לעדכון אינקרמנטלי בדפדפן
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['רכיב', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## ממשקים

### ssrCompile

מיבאים את `ssrCompile` ואת `ssrCompileFile` מ-`@webc.site/pugc/ssr.js`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` מקמפל קוד מקור של Pug ומחזיר פונקציית הדמיה מהצורה `(...args) => html`. `filename` משמש לניתוח `include` יחסית, `basedir` הוא הספרייה הבסיסית של נתיבי ההכללה, ו-`param_li` מגדיר את שמות הפרמטרים של פונקציית ההדמיה.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` קורא ישירות את קובץ התבנית ומקמפל אותו; כאשר `basedir` ריק, נעשה שימוש בספרייה שבה נמצא קובץ התבנית.
- הערך המוגדר כברירת מחדל הוא `['p', 's', 'c', 'h']`. בתבנית ניתן להשתמש ב-`- const [...] = p` כדי להוציא את נתוני הדף. טקסט דינמי וסממנים נמלטים אוטומטית, ו-`!=` מפיק את ה-HTML הגולמני. נתמכות תגיות, סממנים, תנאים, `each` ו-`include`.
- הפונקציה המיוצרת תלויה רק בפונקציות סיוע של זמן-הפעולה ואינה טוענת את מודול Pug. כשל בניתוח התבנית זורק `ERR_PUGC_PARSE`, וסוג צומת שאינו נתמך כרגע זורק `ERR_PUGC_UNSUPPORTED`.

### domCompile

מיבאים את `domCompile` ואת `domCompileFile` מנקודת הכניסה המוגדרת כברירת מחדל `@webc.site/pugc`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` מקמפל לתוך מחרוזת של מודול ESM עצמאי. `filename` ו-`basedir` משמשים לניתוח `include`, `rt_spec` מגדיר את מפרט מודול זמן-הפעולה, ו-`param_sig` מגדיר את חתימת הפרמטרים של הפונקציה המיוצאת כברירת מחדל מהמודול.
- המודול מייצא כברירת מחדל את `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` הוא קטע מסמך שניתן להחדיר ישירות לדף, `node_li` הם צומות שלד סטטיים, `patch(...args)` מעדכן במקום טקסט, מאפיינים, תנאים ורשימות, `unmount()` מנקה צומות בנים.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` קורא ומבצע קומפילציה של קובץ התבנית; כאשר `basedir` ריק, משתמש בספריה שבה נמצאת התבנית.
- לאחר קומפילציה, רשימות משחזרות צומות לפי מפתח; אין DOM וירטואלי, ובזמן הרצון מייבאים רק פונקציות עזר.

### pugAstParse ו־pugFileParse

מייבאים מ־`@webc.site/pugc/parse.js` את `pugAstParse` ו־`pugFileParse`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` מפרש מחרוזת קוד מקור ומפתח `include` באמצעות `pug-load`, ומחזיר את ה־AST שטוח של Pug; אם הניתוח נכשל, מזרק `[ERR_PUGC_PARSE, filename, message]`.
- `pugFileParse(file_path, basedir = '')` קורא ומפרש את קובץ התבנית; כאשר `basedir` ריק, `pug-load` משתמש בספריה שבה נמצאת התבנית.

### עזרים למאפיינים ולתנאים

מייבאים מ־`@webc.site/pugc/attr.js`:

- `htmlEsc(val)` - אסקייפינג של טקסט וערכי מאפיינים ב־HTML.
- `attrHtml(name, val)` - יצירת קטע מאפיין HTML בודד. `null`, `undefined` ו־`false` מחזירים מחרוזת ריקה, `true` מדפיס רק את שם המאפיין, וערכים אחרים מוסקייפים ומוכתבים בתוך מרכאות כפולות.
- `attrParts(attr_li = [], strip_key = false)` - פועלת על רשימת מאפיינים `{ name, val }` ומפרקת אותה לקטעים סטטיים ולביטויים דינמיים, ומחזירה `[parts, dynamic_class_li]` תוך שמירה על סדר המאפיינים. `strip_key` מדלגת על מאפיין `key`.

מייבאים מ־`@webc.site/pugc/analyze.js` את `condChain(node)` - מפתחת צומות תנאים מוטמעים של Pug ל־`[[test, block], ...]`; ענף ה־`else` האחרון משתמש במחרוזת ריקה כביטוי הבדיקה.

### זמן ריצה וקבועים

- `@webc.site/pugc/rt.js` מספק את `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` ו־`$rmBlock` המשמשים בתוצרי הקומפילציה.
- `$tpl(html)` מחזיר פונקציית שיבוט של קטעים; לאחר קריאה הוא מחזיר `[frag, node_li]`. `$f(node)` ו-`$n(node)` קוראים את הצאצא הראשון ואת הצומת האח הבא בהתאמה. `$t(node, val)` מעדכן טקסט, `$a(el, key, val)` מעדכן מאפיינים, `$cls(...parts)` מאחד שמות מחלקות, `$c(el, val)` מגדיר את `className`, ו-`$h(el, html)` מגדיר HTML אמין.
- `$if(anchor, branch_li)` מחזיר `[update, unmount]`; `update(index, arg_li)` מחליף במקום ומשתמש מחדש בענף התנאי, וכל פריט ב-`branch_li` הוא פונקציה המחזירה מופע רינדור. `$each(anchor, itemMake, keyFn)` מחזיר `[update, unmount]`; `update(list, outer_li)` משתמש מחדש בפריטי הרשימה לפי המפתח, וכאשר `keyFn(item, index)` מושמט, משתמשים במדד. `$rmBlock(node_li, un_li)` מבצע לפי סדר את פונקציות הניקוי ומסיר את רשימת הצמתים.
- `@webc.site/pugc/const.js` מייצא את `ERR_PUGC_UNSUPPORTED` (50), `ERR_PUGC_PARSE` (51), `DEFAULT_RT_SPEC` ו-`VOID_TAG_SET`.
- קודי פקודות הקומפילר `OP_TEXT` (1), `OP_ATTR` (2), `OP_CLS` (3), `OP_RAW` (4), `OP_IF` (5) ו-`OP_EACH` (6) משמשים להעברת ייצוג הביניים בין `analyze.js` ל-`dom.js`.
