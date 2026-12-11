# כרטיסים ורשימות מזכוכית מטטת ללא תפרים

כרטיסי קישור/פעולה בעלי מרקם זכוכית שקוף חלקית ורשימות ברשת אדפטיבית; בעת מעבר הסמן מופיע בחלק הימני חץ דק ותומך בהדגשת מצב פעיל.

## דוגמאות שימוש

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Copy', 'העתקת הרכיב בלחיצה אחת', '/Copy']],
  ([name]) => console.log(name)
)
```

## פרמטרים וייצוא

- יצוא ברירת מחדל של `Card(dom, item_li, onPick)`: מחבר רשת קלפים, כאשר כל פריט הוא `[name, brief, href?]`, ומחזיר `[setList, setActive, unmount]`
- ייצוא בשם `cardOne(dom, name, brief, href, onTap)`: הרכבת כרטיס יחיד וחזרה של `unmount()`
