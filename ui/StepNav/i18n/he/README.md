# התקדמות וחזרה בתוך אותו מכל

בכל פעם שנפתח עמוד הבא, מנקה תחילה את הצמתים ואת מאזיני האירועים של העמוד הקודם. בעת החזרה קוראים לפונקציה שצוינה כדי לבנות מחדש את העמוד, מבלי לאחסן במטמון תוכן של טפסים כגון סיסמאות וקודי אימות.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'פרטים' : 'רשימה', 'חזרה לרשימה')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'צפייה בפרטים')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` מרכיב עמוד חדש ומחזיר `[header, un_li]`. מוסיפים את פונקציית הניקוי של העמוד הנוכחי ל-`un_li`.
- כאשר נדרשת כותרת, קוראים פעם אחת ל-`header()`. משתמשים ב-`init(title, backLabel)` כדי לעדכן את הטקסט, או מוסיפים את סרגל הלשוניות ל-`head`. קוראים ל-`setBack(fn)` כדי לשנות את פעולת החזרה; העברת `undefined` תסתיר את כפתור החזרה.
- `nav.back()` פועל באותו אופן כמו לחיצה על כפתור החזרה. בעת יציאה מהמכל קוראים ל-`nav.unmount()`.
