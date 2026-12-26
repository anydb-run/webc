# ניווט בלשוניות עם מראה הניתן להתאמה אישית

[Tab](https://webc.site/zh/ui/Tab) ו-[TabLine](https://webc.site/zh/ui/TabLine) משתפים את מערכת מצב הבחירה ופעולות המקלדת הזו. כאשר נדרש רק ניווט בלשוניות, ניתן להשתמש בהן ישירות.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'יום'], ['week', 'שבוע']],
  'day',
  (value, keyboard) => show(value)
)
```

- כל פריט מכיל לפי הסדר ערך, תווית ו-`render(button, label)` אופציונלי. פונקציית הרינדור יכולה להחזיר פונקציית ניקוי.
- מקשי החצים שמאלה וימינה עוברים במחזוריות, ו-`Home` ו-`End` בוחרים בפריט הראשון והאחרון. כפתורי הלשוניות משתמשים ב-`.TabBtn`, ובמצב בחירה מתווסף `.A`.
- `setVal(value, false)` אינו מפעיל את הפרמטר הרביעי `onChange(value, keyboard)` בעת החלפה. הפרמטר החמישי `onSelect(value, index, previous)` משמש לסנכרון תצוגה חיצונית, והוא מופעל גם באתחול ובהחלפה שקטה. האינדקס של הפריט הקודם בקריאה הראשונה הוא -1.
- יש לעדכן את הלשוניות במקום באמצעות `setLabels(labels)`, ובעת הסרה יש לקרוא ל-`unmount()`.

## פרמטרים וייצוא

- `TabBase(dom, item_li, active_val, onChange, onSelect)` מחזיר `{ nav, setVal, setLabels, unmount }`. כל פריט ב-`item_li` הוא `[value, label = '', render?]`, ו-`render(button, label)` יכולה להחזיר פונקציית ניקוי. אם `active_val` אינו קיים, נבחר הפריט הראשון.
- `onChange(value, keyboard)` מופעל כאשר המשתמש מחליף, כאשר `keyboard` מציין החלפה באמצעות המקלדת. `onSelect(value, index, previous)` מופעל לאחר אתחול, החלפה בידי המשתמש והחלפה שקטה; האינדקס של הפריט הקודם באתחול הוא -1.
- `setVal(value, notify = true, keyboard = false)` מעדכן את הערך הנבחר; כאשר `notify` שווי שקר, `onChange` אינו מופעל. `setLabels(label_li)` מעדכן את טקסט הלשוניות לפי האינדקס, ופריטים שלא סופקו נשארים כפי שהם.
