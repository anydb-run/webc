# ቀላል WebGPU ሪታይም ፕሪሚቲቭ

ለ WebC 3D ንቁጽናዎች ቀላል WebGPU ሩንታይም መሠረታዊ ክፍሎች። ንጹህ JS ሞዱል፣ ስታይል ወይም ምሰሌታ የለም፣ በፋይል በቀጥታ መግባትን እና tree-shaking ማጭላትን ይደግፋል። ዶኬትሪ በኃላፊነት በሦስት ደረጃዎች ተካፍሏል፡ ሥር ደረጃ ማዕከላዊ ሩንታይም፣ `geo/` ጂኦሜትሪ እና መንገዶች፣ `draft/` ኪሳራ፣ ቀለም ጥቅሎች እና ሺደር ክፍሎች።

## ማዕከላዊ ሩንታይም (ሥር ደረጃ)

- `_.js`፡ `mount(host, init)` (አዳፕተርን፣ መሣሪያን፣ መሣሪያ መጥፋትን፣ ዓስንክሮነስ አቆጣጠርን፣ `onLeave` ዋላን እና ሀይዳሪክ ክፈታን ያስተዳድራል) እና `observe(host, onState)` (ማከያየት ተመልካታይነትን፣ ገጽ ማዳረብን፣ ማቅረጭን እና ደንብ ምላክ መቀነስን አንድ ላይ ያካተታል) ያወጣል
- `scope.js`፡ LIFO ሀብት ክፍተት ማፍጠር ያወጣል፣ `[own, slot, dispose, guard]` የሚመልሰው፣ ዓስንክሮነስ ግንባታ ውጤት ላይ ማገገምን፣ ተለዋዋጭ ተናንያ ሀብት ክፍተት መተካት/ማጥፋትን እና ክፈታ ከኋላ አዲስ ሀብት ወዲያው ማጥፋትን በአንድነት ይያዛል
- `loop.js`፡ መንካሽ ሂደት እና `READY`፣ `SKIP`፣ `STOP`፣ `NEXT` ቋሚዎችን ያወጣል፣ `requestAnimationFrame`ን፣ ውግዝ ጊዜታዊ መተንሳትን፣ ደንብ ምላክ መቀነስ ማቆም (በ `pause_reduced` በግልጽ ማጥፋት ይቻላል) እና ዝግጁ ሁኔታ መቀየርን በአንድነት ያስተዳድራል
- `point.js`፡ `pointHost`፣ `pointDoc`፣ `ndcOf` እና `pointNdc` ያወጣል፣ `dom/point.js` ላይ ያለውን ባዶ ማሰረዝ ክስተቶችን የሚጠቀም፣ እያንዳንዱን ፍሬም ወደ ሀግር ሜክኒክ ማነጻጸር ቁልፎችን ሲከብብ ከፊት መለወጥን፣ ማስተወወዝን እና ማከያየት ለውጥን በአንድነት ይያዛል
- `gpu.js`፡ `SAMPLES`፣ `DEPTH`፣ `INDEX_FORMAT`፣ `STRIDE`፣ `OVER`፣ `bufferMake`፣ `attachMake`፣ `textureMake` (ክፈተ ሲኖር ቴክስችርን ወዲያው ይጥፋል)፣ `canvasRelease` (ዝቅተኛ 2D ካናብስን ወደ ዜሮ በመመለስ WebKit ወዲያው መተኛ መፍጠርን ያበራራል)፣ `pixelScale`፣ `dirtySync`፣ `canvasSize` እና `contextInit` ያወጣል
- `pipeline.js`፡ `ADDITIVE`፣ `solidPipeline` (ብዙ-ማርክሳት ጥልቀት ፓይፕላይን)፣ `flatPipeline` (ገጽ ያለ ትኩሳት ፓይፕላይን) እና `quadPipeline` (ትኩሳት ቅንጣት/ሙሉ ገጽ ሦስት-ጎን ቅጽ ፓይፕላይን) ሪጋብህ
- `solid.js`፡ ተናንያ እነጋዊ መሬት (ወደ ትናንተ `GPUBuffer` ሲዋህድ) እና ትናንያ uniform ክፍል ያለ ባለብዙ-ሳምፕል ምርጫ መስመርን ያከማቻል፣ በውስጥ `scope.js` አማካኝነት ግንባታ ማገገምን እና ሀይዳሪክ ክፈታን ያረጋግጣል፣ `[draw, stop, drop]` ይመልሳል
- `target.js`፡ ተመሳጌ ባለብዙ-ሳምፕል ቀለም/ጥልቀት መለጠጊያዎችን ያስተዳድራል፣ ጥፍር ደረጃ ሲገባ ወይም መጠን ሲለወጥ ወዲያው ማጥፋት/መተኛ አድርጎ ይሞላል፣ ማደላ ከተከረ ውጤታማ መለጠጊያዎችን ወዲያው ያገግማል
- ኖድ ውጭ ክፍተት እና ገጽ ክፈታ የባዶ ተቀራይ `onDetach`፣ `onLeave` ስለ [dom](../../../dom/i18n/zh/README.md) ውስጥ `detach.js` ይመለከቱ

## ጂኦሜትሪ እና መንገዶች (`geo/`)

- `geo/strip.js`፡ በአንጻዊ ሶስት-ክፍል በማገናኘት ሶስት-ክፍል ባንዶችን ይገናኛል፣ Safari ሲሰጥ `0xffff` እነጋዊ ሲገኝ ሁሉንም ምርጫ ማጥፋትን ያስወግዳል
- `geo/svgPath.js`፡ `strokePath`፣ `tracePath`፣ `contourSpans` እና `extrudeRibs` ያወጣል፣ ሶስት-ቁጥብ ጠብ ማጣመሪያ ላይ ቁጥብ መጻጠፍን እና መጭመቂያ ልጥቶችን ለመጠቀም ያቀርባል
- `geo/pen.js`፡ 16×16 ሄክሳዳስያዊ ቁምፊ ሥዕላዊ መጻጠፍ ፕሮጀክሽን እና ተገናኝ ቁምፊ መጭመቂያ አካባቢ ስሌት `writingSpan(from, to)` ያወጣል

## ኪሳራ እና ሺደር ክፍሎች (`draft/`)

- `draft/_.js`፡ ጋራ ኪሳራ ጊዜ `DRAFT_DURATION`፣ `SPACER_RATIO`፣ `ASSEMBLY_TILT`፣ `ASSEMBLY_YAW`፣ `TILT_BASE`፣ `TILT_SPAN`፣ `TILT_SETTLE`፣ `TILT_BACK`፣ `OBLIQUE_ANGLE`፣ `obliqueOffset`፣ `draftTrack`፣ ጋራ መጭመቂያ ቀጣይ (`EXTRUDE_START`፣ `EXTRUDE_END`፣ `extrusion`፣ `EXTRUSION`)፣ ፈሳሪ ማናገር (`MENISCUS`)፣ ነዝራ ፒክሴል ወግ-ስር (`HATCH`)፣ ትብር አቧብ ቀለም (`SPACER`)፣ መጻጠፍ (`PEN`)፣ ምርመራ መስመር (`SEGMENT`)፣ መስፋራዊ መስመሮች (`AXES`)፣ ሕዳሴ ክፍተት (`GRID`)፣ ፈሳሪ መሙላት (`LIQUID_FILL`)፣ ጊዜ መጥፋት (`CONTACT_SHADOW`) እና ዝቅተኛ ጠርዝ (`SEAM_FADE`) ሁሉንም በአንድነት ያወጣል
- `draft/stack.js`፡ ንጹህ ስሌት ላይ-ታች ማጭቀፍ ሰለታ `stackPress` ያወጣል፣ ከላይ ወደ ከታች ተዋሌ ላይ ተመሠረቶ `[lower, upper, cap, impact]` ነጭ ርቀትን እና ደመና መጋጠሚያን ይስላል፣ ሶስት-ቁጥብ ምልክት እና ቁምፊ ማጭቀፍ ለመጠቀም ያቀርባል
- `draft/letter.js`፡ ማዕከላዊ ቁምፊ እና ሶስት-ቁጥብ ቁምፊ መለክዮችን (`YAW` እስከ `PALETTE`)፣ `paramsMake()`፣ `wordTheme()` እና `themeApply()`፣ እና ማናገር፣ ወሰን እና የተከፋፈለ ቋሚዎችን በአንድነት ያወጣል
- `draft/enamel.js`፡ ጋራ ቁምፊ ቀለም፣ ቁምፊ መስመር እና ወደ ላይ ማሰማ WGSL ክፍሎችን ያወጣል፣ [ሶስት-ቁጥብ ቁምፊ](../../../Word3d/i18n/zh/README.md) እና [ሶስት-ቁጥብ ቁምፊ](../../../Text3d/i18n/zh/README.md) ለመጠቀም ያቀርባል
- `draft/wgsl.js`፡ ጋራ ሺደር ክፍሎች `ROTATE` እና `BAND` ያወጣል
- የእንቅስቃኝት ወደፈጻጸ፣ የመስኮት ቋሚዎች እና የፍቶ ፈጠንጣን [ease](../../../ease/i18n/zh/README.md) ይመልከቱ፣ ከ `../ease/_.js` እንደ ያለበት ያስገባ
