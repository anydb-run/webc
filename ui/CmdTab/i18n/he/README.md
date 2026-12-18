# לוח לסירוגי פקודות ממקורות מרובים

לוח להצגת פקודות מורכבות המשלב את `Tab`, `Select`, `Code` ו-`store`, התומך בהטמעת אפשרויות נפתלות בכותרות הכרטיסיות, בסנכרון בזמן אמת של תוצאות הפקודות ובשמירה מתמשכת של ההעדפות המקומיות.

## דוגמאות שימוש

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'מקוון',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'מקומי',
      [
        ['bun', 'bun'],
        ['npx', 'npx']
      ],
      (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box',
      'sh',
      'pm_key'
    ]
  ],
  'online',
  'tab_key'
)
```

## פרמטרים וערכי החזרה

- `dom`: צומת האירוח שאליו יוצמד המרכיב
- `tab_li`: רשימת זוגות לשונית `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, שבה `opt_li` היא רשימת זוגות `[[value, label, meta?], ...]`
- `active_val`: ערך המפתח של הכרטיסיה המופעלת כברירת מחדל
- `store_key`: שם מפתח אופציונלי לשמירה מתמשכת של הכרטיסיה הנבחרת
- מחזיר `[setLabels, refresh, unmount]`: עדכון דינמי של כותרות הכרטיסיות, חידוש כפייה של תוכן הפקודות ופונקציית ניקוי הסרה
