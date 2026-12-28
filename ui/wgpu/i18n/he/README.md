# פרימיטיביים קלים להרצת WebGPU

פרימיטיבי ריצה קליל ל־WebGPU לנכסי WebC תלת־ממדיים. מודול JS טהור, ללא סגנונות וללא דמו, תומך בייבוא ישיר לפי קובץ ובאופטימיזציית tree-shaking. המבנה מחולק לשלוש שכבות לפי אחריות: שכרת ה־runtime הראשית, `geo/` – גיאומטריה ומסלולים, `draft/` – צירוף, פלטות צבע ופרטי shaders.

## ריצה מרכזית (שכרת ראש)

- `_.js`: מייצאת `mount(host, init)` (מנהלת adapters, device, אובדן device, keepalive אסינכרוני, רשת בטיחות `onLeave` והפרקה אידמפוטנטית) ו־`observe(host, onState)` (מעקב מאוחד של נראות viewport, הדחת עמוד, זום והעדפת motion מוגבל)
- `scope.js`: מפעיל scope של משאבים בסדר LIFO, מחזיר `[own, slot, dispose, guard]`, מטפל בהחזרה לגרסה בעת כישלון יזמות אסינכרונית, שחרור slot משאב יחיד מ־mutable והשמדה מיידית של משאב חדש אחרי הפרקה
- `loop.js`: מייצאת את ה־loop המנהל וקבועי `READY`, `SKIP`, `STOP`, `NEXT`; ניהול מאוחד של `requestAnimationFrame`, עירור טיימר שינה, השהיה במצב motion מוגבל (ניתן להשבית במפורש באמצעות `pause_reduced`) והחלפת מצב readiness
- `point.js`: מייצאת `pointHost`, `pointDoc`, `ndcOf` ו־`pointNdc`; מבוססת על `dom/point.js` ומחזירה אירועי pointer גלובליים, משלבת בכל פריים לקריאת layout בודדת ומטפלת באופן אחיד באובדן פוקוס, יציאה ומאפסון viewport
- `gpu.js`: יצוא `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (במעבר מידת בתים - הקצאה בלבד; במעבר נתונים - גם העלאה), `frameMake` (uniform משותף בקישור 0 ומשלוח יחיד), `attachMake`, `textureMake` (בכישלון העלאה - הריסת הטקסטורה אוטומטית), `canvasRelease` (אפסון קנבס דו־ממדי זמני כדי לזרז את איסוף WebKit), `pixelScale`, `dirtySync`, `canvasSize` ו־`contextInit`
- `pipeline.js`: יצוא `ADDITIVE`, `solidPipeline` (צנרת עומק רב־דגימה), `flatPipeline` (צנרת מישורית חד־דגימה ללא מקצוע) ו־`quadPipeline` (צנרת פס־משולשים חד־דגימה לחלקיקים/מסך־מלא; בפלט אדוק - מעבירים false כדי לכבות בלור)
- `solid.js`: מקיפה mesh אינדקס יחיד (משולב ב־`GPUBuffer` בודד) ועדית render multisample עם uniform block יחיד; מבפנים משתמשת ב־`scope.js` להבטחת החזרה בעת כישלון יזמות ושחרור אידמפוטנטי; מחזירה `[draw, stop, drop]`
- `target.js`: לקנבס דו־ממדי טהור - `flatTarget`, ללא הקצאת מקצוע עומק. לקנבס תלת־ממדי - ניהול מקצועי צבע ועומק חוזרים; בחד־דגימה כותבים ישירות לקנבס ומקצים מקצוע עומק בלבד; במעבר לשלב מישורי או בשינוי מידות - שחרור וביצירה חוזרת אוטומטיים; בכישלון הקצה - התקלות אוטומטית של מקצועים שכבר נבנו
- ניטור משולב של offscreen צומת והפרקה עמוד – `onDetach`, `onLeave`; ראו [dom](../../../dom/i18n/zh/README.md) – `detach.js`

## גיאומטריה ומסלולים (`geo/`)

- `geo/strip.js`: בונה strips של משולשים באמצעות משולשים דגנרט, תוך הימנעות מבעיית Safari בהיפגש `0xffff` restart index – השמת סבב ציור שלם
- `geo/svgPath.js`: מייצאת `strokePath`, `tracePath`, `contourSpans` ו־`extrudeRibs`, לשימוש חוזר בשכבת wireframe תלת־ממדייה לסרטור קונוור ועמודי extrusion
- `geo/pen.js`: מייצאת הפרויקציה של מסלול pen בסדר 16×16 hexagonal וחישוב טווח חפיפה בין pen־ים סמוכים – `writingSpan(from, to)`

## צירוף ופרטי shaders (`draft/`)

- `draft/_.js`：ייצוא מאוחד של זמני עיצוב משותפים `DRAFT_DURATION`、`SPACER_RATIO`、`ASSEMBLY_TILT`、`ASSEMBLY_YAW`、`obliqueOffset`、`draftTrack`、עקומות החרוץ המשותפות (`EXTRUDE_START`、`EXTRUDE_END`、`EXTRUSION`)、גלים בממשק הנוזל (`MENISCUS`)、קווי אלכסון תת־פיקסל (`HATCH`)、ציור שכבת הפרדה דקה (`SPACER`)、קו יוטה (`PEN`)、קטעי קו לניתוח (`SEGMENT`)、צירי צלב (`AXES`)、רשת הנדסית (`GRID`)、מילוי ממשק הנוזל (`LIQUID_FILL`)、צל מגע (`CONTACT_SHADOW`) והבהלה הצרה של אימון קצה (`SEAM_FADE`)
- `draft/stack.js`: מייצאת פונקציית stack press טהורה – `stackPress`; מחשבת `[lower, upper, cap, impact]` – רווח נטו והיבט contact עם דמפוף, בסדר מלמעלה למטה; לשימוש חוזר במדליות ובטקסט תלת־ממדיים
- `draft/letter.js`: התאמות פרמטרים מאוחדות ל־lettermark ולטקסט תלת־ממדי (`YAW` עד `PALETTE`); `paramsMake()`, `wordTheme()` ו־`themeApply()`; וכן קבועי גל, פוקוס ו־stagger
- `draft/enamel.js`: מייצאת פרטי WGSL משותפים – צביעה literal, קוון חתך ומשטח elevated; לשימוש חוזר ב־[lettermark תלת־ממדי](../../../Word3d/i18n/zh/README.md) וב־[טקסט תלת־ממדי](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: מייצאת פרטי shader משותפים – `ROTATE` ו־`BAND`
- לפרטי התקדמות האנימציה, קבועי קשת ופונקציות מעקב ראו [ease](../../../ease/i18n/zh/README.md); ייבוא לפי הצורך מ-`../ease/_.js`
