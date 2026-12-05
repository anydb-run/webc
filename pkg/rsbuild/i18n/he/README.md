# @webc.site/rsbuild

מקבץ פלוגי [Rsbuild](https://rsbuild.dev/) וביניית חומרי שרת פיתוח המאחד בנייה עבור Web ו-[Lynx](https://lynxjs.org/) כאחד.

מטפל בהעמסת תרגום Stylus ובבדיקת אילוצי סגנון בין-רכיבי, בכתיבה מחדש בזמן אמת של מאקרו `$i18n`, בצד ממשק לבקשות חבילות שפה בתקופת פיתוח ורענון חם לעדכוני קבצים, וכן בממשק אינדקס משאבים לאתר תצוגת רכיבים.

## שימוש

הדגמה מתוך [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// יצירת הגדרת Web Rsbuild עם ביניית חומרי תצוגה בשרת פיתוח
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // יצירת הגדרת Lynx Rsbuild עם ערוץ טעינה מחדש SSE
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// אימות כללי סגנון רכיבי (אין @import בין-רכיבי בתוך _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## ממשקים

### rsbuildConf

`await rsbuildConf(opts)` יוצר אובייקט הגדרת Rsbuild מלא:

- אופציות כלליות: `cwd`, `target` (`'web'` או `'lynx'`), `entry`, `out_dir` (ברירת מחדל `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- אופציות ייחודיות ל-Web: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- בעת בחירת `target: 'lynx'` נטען [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin), מתבצע פניה אוטומטית של `@webc.site/web`, `clip.js` ו-`scroll.js` ליישומו המהווה של [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) ומוגדר אסטרטגיית פיצול `all-in-one`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` ונתיב אירועי קבע `I18N_WATCH_PATH` (`'/_i18n_watch'`) מיוצאים מהכניסה ברירת המחדל:

- רץ `stylCheck` לפני העברת `.styl`
- בעת העברת מודול `.js` המכיל `$i18n`, מזהה כלפי מעלה את `i18n/<from_lang>/_.nt` של הרכיב וקורא ל-`i18nTransform`
- בשרת הפיתוח מובנה ממשק תרגום לפי צורך ב-`/_i18n/<comp_key>/<lang>.js` ושליחת SSE בעת זיהוי שינויים בקבצי `.nt`

### stylCheck ו-stylCompile

מוגד מש-`@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: בודק האם בתוך כל הקבצים המתחילים ב-`/_.styl` קיימים כללי `@import`; כשנמצאת פניה בין-רכיבית, מעלה שגיאה מסוכמתת ומצביע על הצורך לייבא מ-`_.js`
- `stylCompile(code, file_path, compress = false)`: קודם רץ `stylCheck`, ואז תורגם למחרת CSS טהור באמצעות [Stylus](https://stylus-lang.com/)

### pluginLynxReload ו-lanIpFind

מוגד מש-`@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: מגדיר נקודת קצה SSE ב-`RELOAD_PATH` (`'/_webc_reload'`); לאחר כל תרגום מקוטע ללא שגיאות ב-Lynx, שולח `data: reload` לקליינט המארח
- `lanIpFind()`: מחזיר את כתובת ה-LAN הראשונה שאינה loopback ב-IPv4 במכשיר המקומי, לאפשרת סריקת QR או הזנת כתובת ניפוי למכשירים ניידים

### כלים ופלוגים לאתר התצוגה

מוגד מש-`@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: במצב פיתוח של אתר התצוגה, חוסם את `/ls/<lang>.json` ו-`/doc/<Comp>/<lang>.md` ומחזיר דינמית את רשימת הרכיבים והתיעוד
- ייצואים עזריים: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
