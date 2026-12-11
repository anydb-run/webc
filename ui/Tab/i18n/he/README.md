# רכיב החלפת לשוניות (תומך בפינות שוקעות חלקות ובשמירה מתמשכת)

רכיב סרגל לשוניות רב-פלטפורמות, התומך בהחלפת ניווט בלבד, לשוניות דינמיות מבוססות פונקציה ותצוגת לשוניות עם פינות שוקעות חלקות ופאנלי תוכן.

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
- `item_li`: מערך הגדרות לשונויות `[[val, label, renderPanel?], ...]`, כאשר `label` יכול להיות מחרוזת או פונקציה
- `active_val`: ערך הפריט הנבחר בברירת מחדל
- `onChange(val)`: קריאת חזרה לשינוי הפריט הנבחר
- `store_key`: שם מפתח אופציונלי לאחסון מתמשך ב-`localStorage`
- מחזירה `[setVal, setLabels, unmount]`: פונקציית מעבר אקטיבי, פונקצית עדכון טקסט תוויות במקום ופונקציית ניקוי
