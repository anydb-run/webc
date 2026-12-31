# @webc.site/3d

כלי שורת פקודות לנכסי WebC תלת־ממדיים: כווץ WGSL, לודר Rspack ובסיס בדיקת WebGPU. ללא תלויות בריצת שגרה; הדפדפן אינו צריך לפענח.

חיווי מקדים של רכיבים ובניית האתר משתפים אותו בהיגיון לדחיסת שדרים. נקודת הכניסה לחיווי המקדים נוצרת בזיכרון, ללא כתיבת סקריפט זמני. הסקריפט משתמש בדוחס באמצעות הייבוא המובנה מחדש `import pack from '@webc.site/3d'`.

## התקנה וכיווץ אוטומטי

מתקין כתלות פיתוח אופציונלית:

```sh
bun i -D @webc.site/3d
```

לאחר התקנת `@webc.site/3d` לפרויקט, `@webc.site/rsbuild` משתמש אוטומטית ב־`@webc.site/3d/loader.js` כדי לכווץ את כל קבצי `*.wgsl.js` בעת בניית ייצור; אתרים שלא התקינו את החבילה אינם נפגעים כלל.

## שורת פקודות

- `webc-3d mesh <תיקיית נכסים...>`: בדיקת המפתח שנוצר, גבולות הפרגמנטים ותאימות ל-Safari — ללא צורך בפתיחת דפדפן
- `webc-3d pack <shader.wgsl.js> [-o <out>]`：מכווץ את השדרי ומציג נפח raw / gzip / Brotli ויחס כיווץ
- `webc-3d check <shader.wgsl.js...>`: בחירת דפדפן באמצעות `--browser chrome|webkit|safari|both|all` (ברירת מחדל: `chrome`; `both` = `chrome` headless + `webkit` offscreen), קידוד גם בצורה פרוסה וגם בצורה מדוכסת במקביל, יציאה בקוד לא-אפס בעת קיום שגיאה או אזהרה
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: קריאת `bench.js` מספרתי האסטים, מדידת גודל השדרים, זמן התחלה, משאב CPU ו-WebGPU
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: ייצוא צילומי מסך לכל שלב לפי `bench.js`; כשצוין `--diff`, המצא סטטיסטיקת שגיאת פיקסלים
- `webc-3d preview <assetDir> [-p 3200]`：מפעיל שירות תצוגה חיה עם החלפת רקע בהיר/כהה ומציגת קצב פריימים
- `webc-3d audit <target>`: בדיקת ספרתי build או URI; ברירת מחדל: `chrome` headless; `--browser webkit` להריצת WebKit offscreen ב-macOS, `--browser both` להריצת שני מנועים headless; `--paths` לציון עמודים, `--viewports` לציון צוהרת, `--wait` לציון המתנה (ב-millisecond) לאחר מוכנות; בעמוד ראשי עם כותרת תלת-ממדית, בדיקת ניגודיות גליפים מתבצעת לאחר סיום ה-outline (במצב URI אי אפשר לתפוס שגיאות של שלב הטעינה המוקדם)
- קבלת הרכיב ישירות, תוך דילוג על בניית האתר וביקורת הדף. לצפייה באנימציה בנפרד, ניתן להריץ `webc-3d preview ui/Captcha3d` וללחוץ על המסך לניגון חוזר. ב־`bench.js` של הרכיב ניתן להגדיר גובה באמצעות `cssHeight`, לייצר בתים לדוגמה באמצעות `fixture()` בסביבת Bun, ו־`poseMake(data)` בדפדפן מקבל את הדוגמה.
- `webc-3d verify <ספרתי build> <ספרתי אסטים...> -o <ספרתי output>`: בדיקה לפני מסירה – mesh, שדרים, benchmark, keyframes ועמוד אמיתי; באותה הרצה, שיתוף שימוש בדפדפן headless יחיד או בחלון Safari אוטומטי, ושחרור בסיום, בשגיאה או בקבלת אות קטיעה; ברירת מחדל: `both` headless (`chrome` + `webkit` offscreen); חלון Safari אמיתי נפתח רק כשצוין במפורש `--browser safari` או `all`; תומך `WEBC_SAFARI_DRIVER=mcp` להפעלת דרייבר MCP של המערכת, `WEBC_SAFARI_DRIVER=tp` לאמת גרסת תצוגה מקדימה טכנית; כישלון מחזיר מצב לא-אפס
- קוד המקור של ה-driver ל-`webkit` offscreen ממוקם ב-`native/webkit/`; בפעם הראשונה, קידוד אוטומטי באמצעות `zig cc` (עם fallback ל-`/usr/bin/clang`), וה-cache נשמר ב-`.cache/webkit-runner`
- כאשר אוטומציית Safari אינה מורשית, הכלי מנסה רק אישור לא־אינטראקטיבי; במצב של חוסר הרשאות או דרישת סיסמה — מוצגת שגיאה באופן מיידי

## מגבלות שדרי

- מזהים באותיות לטיניות בלבד, קבועים עשרוניים נעים ופסיקי שורה; פסיקי גוון יובילו לכישלון כיווץ
- שמור שמות כניסה (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), שמות תכונות ורכיבי וקטור
- לאחר שינוי כללי כיווץ, השתמשו ב־`webc-3d check` וב־`webc-3d shot --diff` לאמת שקילות תרגום ותצוגה
