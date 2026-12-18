# רכיב החלפת לשוניות (תומך בפינות שוקעות חלקות ובשמירה מתמשכת)

רכיב סרגל לשוניות רב־פלטפורמי, התומך במעבר ניווט טהור, בהצגה מותאמת של לשוניות ובתצוגת לשוניות חלקה עם פאנלי תוכן וזוויות קעורות.

## דוגמת שימוש

```js
const [setVal, setLabels, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## פרמטרים וערכי חזרה

- `dom`: נקודת הצמדה למארח
- `item_li`: מערך תצורות לשוניות `[[val, label, renderPanel?, labelRender?], ...]`, `label` מוגדר תמיד כמחרוזת, ו־`labelRender(btn)` משמש להטמעת תוכן מותאם בתוך הכפתור
- `active_val`: ערך הפריט הנבחר בברירת מחדל
- `onChange(val)`: קריאת חזרה לשינוי הפריט הנבחר
- `store_key`: שם מפתח אופציונלי לאחסון מתמשך ב-`localStorage`
- מחזיר `[setVal, setLabels, unmount]`: פונקציית מעבר פעילה, פונקציית עדכון טקסט הלשוניות לפי מיקום `setLabels([label, ...])` ופונקציית ניקוי
