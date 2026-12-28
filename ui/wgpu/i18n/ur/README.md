# ہلکے WebGPU رٹ ٹائم پرنیٹوز

WebC 3D اقسام کے لیے ہلکا پھلکا WebGPU runtime primitives۔ خالص JS ماڈیول، بغیر اسٹائل یا ڈیمو کے، فائل کے مطابق براہِ راست import اور tree-shaking optimization کی سہولت۔ ڈائریکٹری ذمہ داری کے لحاظ سے تین سطحوں میں مرتب ہے: root layer میں core runtime، `geo/` میں geometry اور paths، `draft/` میں drafting، palettes اور shader snippets۔

## مرکزی رن ٹائم (روٹ لیول)

- `_.js` : `mount(host, init)` export کرتا ہے (adapter، device، device loss، async keepalive، `onLeave` safety net اور idempotent unmount کا انتظام) اور `observe(host, onState)` (viewport visibility، page hide، scaling اور reduced motion effects کی یکجا نگرانی)
- `scope.js` : LIFO resource scope factory export کرتا ہے، `[own, slot, dispose, guard]` return کرتا ہے، async init failure rollback، mutable single resource slot کی replacement اور release، اور unmount کے بعد نئے resource کی فوری disposal کا یکجا انتظام
- `loop.js` : driving loop اور `READY`، `SKIP`، `STOP`، `NEXT` constants export کرتا ہے، `requestAnimationFrame`، sleep timer wake-up، reduced motion effects pause (jo `pause_reduced` سے explicitly بند کیا جا سکتا ہے) اور ready state switching کا یکجا انتظام
- `point.js` : `pointHost`، `pointDoc`، `ndcOf` اور `pointNdc` export کرتا ہے، `dom/point.js` پر مبنی global pointer events reuse کرتا ہے، ہر frame میں single layout read میں merge اور focus loss، leave اور viewport change reset کا یکجا انتظام
- `gpu.js` سے `SAMPLES`، `DEPTH`، `INDEX_FORMAT`، `STRIDE`، `OVER`، `bufferMake` (بائٹس کی تعداد دینے پر صرف الوکیشن، ڈیٹا دینے پر ساتھ اپلوڈ)، `frameMake` (بائنڈنگ 0 پر موجود uniform اور واحد سبمیشن کا مشترکہ)، `attachMake`، `textureMake` (اپلوڈ ناکام ہونے پر ٹیکسچر کی خودکار تباہی)، `canvasRelease` (عارضی 2D کنوس کو صفر کر کے WebKit کو بروقت واپسی میں مدد)، `pixelScale`، `dirtySync`، `canvasSize` اور `contextInit` برآمد کیے جاتے ہیں
- `pipeline.js` سے `ADDITIVE`، `solidPipeline` (ملٹی سیمپلنگ ڈیپتھ پائپ لائن)، `flatPipeline` (بافر-محروم سنگل سیمپلنگ فلٹ پائپ لائن) اور `quadPipeline` (سنگل سیمپلنگ پارٹیکل/فل اسکرین ٹرائی اسٹریپ پائپ لائن، غیر شفاف آؤٹ پٹ کے لیے false گزاریں تو مکسنگ بند) برآمد کیے جاتے ہیں
- `solid.js` : single index mesh (single `GPUBuffer` میں merged) اور single uniform block کے multi-sample render passes encapsulate کرتا ہے، اندرونی طور پر `scope.js` کے ذریعے init rollback اور idempotent release یقینی بناتا ہے، `[draw, stop, drop]` return کرتا ہے
- `target.js` میں محض 2D کنوس کے لیے `flatTarget` استعمال ہوتا ہے، ڈیپتھ اٹیچمنٹ کی الوکیشن نہیں کی جاتی۔ 3D کنوس میں دوبارہ استعمال کے قابل رنگ اور ڈیپتھ اٹیچمنٹس کی انتظامیہ کی جاتی ہے، سنگل سیمپلنگ پر براہِ راست کنوس میں لکھا جاتا ہے، صرف ڈیپتھ اٹیچمنٹ الوکیڈ ہوتی ہے، فلٹ مرحلے میں داخلے یا سائز کی تبدیلی پر خودکار خارج اور دوبارہ تعمیر کی جاتی ہے، الوکیشن ناکام ہونے پر پہلے سے تیار کردہ اٹیچمنٹس خودکار واپس لے لی جاتی ہیں
- node offscreen اور page unmount کی combination listeners `onDetach`، `onLeave` کے لیے [dom](../../../dom/i18n/zh/README.md) کا `detach.js` دیکھیں

## Geometry اور Paths (`geo/`)

- `geo/strip.js` : degenerate triangles سے triangle strips join کر کے Safari میں `0xffff` پر index restart کی وجہ سے پوری draw call discard ہونے کی problem سے بچاؤ
- `geo/svgPath.js` : `strokePath`، `tracePath`، `contourSpans` اور `extrudeRibs` export کرتا ہے، 3D wireframe overlay layer کے لیے contour stroke اور extrude lines کی reuse کی سہولت
- `geo/pen.js` : 16×16 hex pen stroke path projection اور adjacent stroke overlap span calculation `writingSpan(from, to)` export کرتا ہے

## Drafting اور Shader Snippets (`draft/`)

- `draft/_.js`: مشترکہ ڈرافٹنگ مدت `DRAFT_DURATION`، `SPACER_RATIO`، `ASSEMBLY_TILT`، `ASSEMBLY_YAW`، `obliqueOffset`، `draftTrack`، مشترکہ ایکسٹروژن کیورز (`EXTRUDE_START`، `EXTRUDE_END`، `EXTRUSION`)، مائع سطح کی لہریں (`MENISCUS`)، سب پکسل ڈائیگنل لائنیں (`HATCH`)، تھنک اسپیسر شیڈنگ (`SPACER`)، آؤٹ لائن (`PEN`)، تجزیاتی سیکمنٹس (`SEGMENT`)، کریس ایگز (`AXES`)، انجینئرنگ گرڈ (`GRID`)، مائع بھرائی (`LIQUID_FILL`)، رابطہ سایہ (`CONTACT_SHADOW`) اور چپکتی تنگ کنارے ختمی (`SEAM_FADE`) کی یکجا ایکسپورٹ کرتا ہے
- `draft/stack.js` : pure computation stack-press function `stackPress` export کرتا ہے، top-to-bottom order میں `[lower, upper, cap, impact]` net spacing اور damped contact impact calculation کرتا ہے، 3D badges اور text pressing کی reuse کی سہولت
- `draft/letter.js` : unified monogram اور 3D text parameter offsets (`YAW` سے `PALETTE` تک)، `paramsMake()`، `wordTheme()` اور `themeApply()`، plus wave، focus اور stagger constants
- `draft/enamel.js` : shared literal coloring، profile lines اور elevation WGSL snippets export کرتا ہے، [3D Monogram](../../../Word3d/i18n/zh/README.md) اور [3D Text](../../../Text3d/i18n/zh/README.md) کی reuse کی سہولت
- `draft/wgsl.js` : shared shader snippets `ROTATE` اور `BAND` export کرتا ہے
- اینیمیشن پروگریس، آرک مستقلات اور فالو فنکشنز [ease](../../../ease/i18n/zh/README.md) میں دیکھیں، `../ease/_.js` سے ضرورت کے مطابق درایں کریں
