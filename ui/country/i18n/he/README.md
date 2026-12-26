# שמות מדינות ואזורים, כינויי חיפוש וקידומות טלפון

[SelectCountry](https://webc.site/zh/ui/SelectCountry) ו-[InputPhone](https://webc.site/zh/ui/InputPhone) משתמשים באותם קודי אזור ושמות מותאמים מקומית. בעת הקריאה, להעביר את השפה הנוכחית `LANG` מ-[$i18n](https://webc.site/zh/ui/$i18n).

- `likelyRegion(lang)` מעדיף לקחת את האזור מתווית השפה; אחרת, משתמש ב-`Intl.Locale` כדי להסיק את האזור הנפוץ.
- `regionNames(lang)` מחזיר פונקציית שאיפה `(iso) => [name, alias_li]`. העברת קוד אזור דו-תווי תחזיר את השם המותאם מקומית ואת כינוי החיפוש. הכינוי כולל את קוד האזור, את הקיצור בשפה המקומית ואת השם באנגלית.
- `countryOptions(lang)` מייצר אפשרויות ל-[SelectSearch](https://webc.site/zh/ui/SelectSearch); כל פריט הוא `[קוד אזור, שם מותאם מקומית, '', רשימת כינויי חיפוש]`, מנוטרלים לפי אזור ומסודרים לפי השפה הנוכחית; כמה קידומות של אותו אזור יכולות לשמש לחיפוש.
- `localizedOptions(build)` מחזיר מפעיל אפשרויות שפה עם מטמון `(lang) => options`. עבור אותה שפה, המערך הקפוא ורשימת הכינויים מוחזרים לשימוש חוזר; מתאים ל-`SelectCountry` או לבוחר מותאם אישית לנצל שוב את תוצאות הבנייה.
- `dial.js` מייצא כברירת מחדל רשימת קידומות SMS; כל שורה כוללת קוד אזור וקידומת עם סימן +. הרשימה מבוססת על [קודי טלפון של Alibaba Cloud](https://help.aliyun.com/zh/sms/product-overview/dialing-codes) ועל [רשימת יעדי SMS](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland). רשימת בחירת המדינות כוללת גם אזורים שאין להם פריט SMS עצמאי ב[טבלת האזורים של מחלקת הסטטיסטיקה של האו"ם](https://unstats.un.org/unsd/methodology/m49/overview/).
