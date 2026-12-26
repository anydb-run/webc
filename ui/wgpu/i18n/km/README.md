# បដិសណ្ឋារកម្មមូលដ្ឋានស្រាល ពេលជ្រាប WebGPU

ប្រាម runtime ដ៏ស្រាលសម្រាប់កំណត់ស្នាដ៌ WebC 3D។ ម៉ូឌុល JS ទាំងស្រុង គ្មានស្តាយល គ្មានការបង្ហាញ គាំទ្រការនាំចូលតាមឯកសារដោយផ្ទាល់ និងការបង្រួម tree-shaking។ ថតបែងចែកតាមតួលេខវិស័យជាបីស្រទាប់៖ ស្រទាប់ឈាស runtime មូលដ្ឋាន, `geo/` geometry និង path, `draft/` drafting palette និង fragment កំពត។

## Runtime មូលដ្ឋាន (ស្រទាប់ឈាស)

- `_.js`៖ បញ្ចេញ `mount(host, init)` (គ្រប់គ្រង adapter, device, ការបាត់ device, ការរក្សាភាពរស់, បង្គារសុវត្ថិភាព `onLeave` និងការដោះលែង idempotent) និង `observe(host, onState)` (ការស្លាប់ឮរួម viewport ដែលមើលឃើញ, ទំព័រលាក់, ការពង្រីក និង reduced motion)
- `scope.js`៖ បញ្ចេញការបង្កើត scope តម្រូវការ LIFO, ត្រឡប់ `[own, slot, dispose, guard]`, ដោះស្រាយរួម rollback ពេល initialization បាត់បង់, ការជំនួស និងដោះលែង slot តម្រូវការតែមួយដែលអាចផ្លាស់ប្តូរ ព្រមទាំងការបំផ្លាញដោយភ្លាមៗក្នុងតម្រូវការថ្មីបន្ទាប់ពីការដោះលែង
- `loop.js`៖ បញ្ចេញ loop ចលរុញ និង constant `READY`, `SKIP`, `STOP`, `NEXT`, គ្រប់គ្រងរួម `requestAnimationFrame`, ការ توق timer អង្រែ, reduced motion ផ្អាក (អាចបិទដោយ `pause_reduced` ឱ្យច្បាស់) និងការប្តូរ status ត្រៀមរួច
- `point.js`៖ បញ្ចេញ `pointHost`, `pointDoc`, `ndcOf` និង `pointNdc`, ផ្អែកលើ `dom/point.js` ប្រើឡើងវិញ pointer ព្រឹត្តការណ៍ទូទៅ, រៀបបញ្ចូលរាល់ frame ជាការអាន layout ម្តង់ ហើយដោះស្រាយរួម ការបាត់ focus, ការចេញ និងការ reset ពេល viewport ផ្លាស់ប្តូរ
- `gpu.js`៖ បញ្ចេញ `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`, `attachMake`, `textureMake` (ប្រសិនបើ upload បាត់បង់ បំផ្លាញ texture ដោយស្វ័យប្រវត្តិ), `canvasRelease` (បិទ canvas 2D បណ្តោះអាសន្នទៅ 0 ដើម្បីជំរុញ WebKit ដកវិញបានកាន់តែឆាប់), `pixelScale`, `dirtySync`, `canvasSize` និង `contextInit`
- `pipeline.js`：ចេញ `ADDITIVE`、`solidPipeline`（បំពង់កម្រាស់ពំណាក់ច្រើន）、`flatPipeline`（បំពង់ប្លង់ពំណាក់តែមួយគ្មាន buffer）និង `quadPipeline`（បំពង់ខ្សែស្ថានពំណាក់តែមួយសម្រាប់ភាគល្អិត/ពេញអេក្រង់）
- `solid.js`៖ រៀបរាប់ render pass ច្រើន sample នៃ mesh មួយ index (រួបរួមជា `GPUBuffer` តែមួយ) និង uniform block តែមួយ, ក្នុងខាងតាមរយៈ `scope.js` ធានា rollback initialization និងការដោះលែង idempotent, ត្រឡប់ `[draw, stop, drop]`
- `target.js`៖ គ្រប់គ្រង color/depth attachment ច្រើន sample ដែលអាចប្រើឡើងវិញ, ដោះលែង និងសង្កាត់ឡើងវិញដោយស្វ័យប្រវត្តិពេលចូលដំណាក់កាល flat ឬទំហំផ្លាស់ប្តូរ, rollback attachment ដែលបានសង្កាត់រួច ប្រសិនបើ allocation បាត់បង់
- ការស្លាប់ឮរួម node ចេញពី screen និង page unmount `onDetach`, `onLeave` មើល [dom](../../../dom/i18n/zh/README.md) ក្នុង `detach.js`

## Geometry និង path (`geo/`)

- `geo/strip.js`៖ បង្កើត triangle strip ដោយប្រើ triangle សម្មាស, ជៀសវាងបញ្ហា Safari នៅពេលជួប `0xffff` restart index បាត់បង់ draw call ទាំងមូល
- `geo/svgPath.js`៖ បញ្ចេញ `strokePath`, `tracePath`, `contourSpans` និង `extrudeRibs`, ផ្តល់ឱ្យ wireframe overlay 3D ប្រើឡើងវិញ contour stroke និង extrusion connecting lines
- `geo/pen.js`៖ បញ្ចេញ 16×16 hex stroke order path projection និងការគណនាចន្លោះ overlap នៃ stroke ជិតគ្នា `writingSpan(from, to)`

## Drafting និង fragment កំពត (`draft/`)

- `draft/_.js`：បង្រួមនាំចេញ រយៈពេលបង្កើតរូបចែករំដោះ `DRAFT_DURATION`、`SPACER_RATIO`、`ASSEMBLY_TILT`、`ASSEMBLY_YAW`、`TILT_BASE`、`TILT_SPAN`、`TILT_SETTLE`、`TILT_BACK`、`OBLIQUE_ANGLE`、`obliqueOffset`、`draftTrack`、ក្រាហ្វ extrude ចែករំដោះ（`EXTRUDE_START`、`EXTRUDE_END`、`extrusion`、`EXTRUSION`）、រលកផ្ទៃទឹក（`MENISCUS`）、បន្ទាត់អង្កត់ក្រោមពិចិត្រភពលក់（`HATCH`）、ពណ៌ស៊ុមស្តាបតិច（`SPACER`）、បន្ទាត់ខាងក្រៅ（`PEN`）、ក្រឡាវិភាគ（`SEGMENT`）、អ័ក្សកូអរដោនេកាត់（`AXES`）、ក្រឡាគំនូរវិសេវកម្ម（`GRID`）、ជ្រលក់ផ្ទៃទឹក（`LIQUID_FILL`）、ស្រមោលទាក់ទង（`CONTACT_SHADOW`） និង បន្ទាត់ក្លាជិតស្តើង（`SEAM_FADE`）
- `draft/stack.js`៖ បញ្ចេញ function stack បន្ទាប់ `stackPress` គ្រាន់តែគណនា, គណនា `[lower, upper, cap, impact]` clearance អស់ និង contact impact កាត់ damping តាមបន្ទាប់ ពីលើចុះក្រោម, ផ្តល់ឱ្យ 3D logo និង letterpress ប្រើឡើងវិញ
- `draft/letter.js`៖ បង្រួបបង្រួម parameter offset នៃ logo និង letter 3D (`YAW` ដល់ `PALETTE`), `paramsMake()`, `wordTheme()` និង `themeApply()`, ព្រមទាំង constant រលក, focus និង stagger
- `draft/enamel.js`៖ បញ្ចេញ fragment WGSL ចែករំដោះ letter ពណ៌, បន្ទាត់ cross-section និង raise, ផ្តល់ឱ្យ [logo 3D](../../../Word3d/i18n/zh/README.md) និង [letter 3D](../../../Text3d/i18n/zh/README.md) ប្រើឡើងវិញ
- `draft/wgsl.js`៖ បញ្ចេញ fragment កំពត ចែករំដោះ `ROTATE` និង `BAND`
- ការដើរទំនីរ ថេររ៉ាដ្យាន និងមុខងារតាមដាន មើល [ease](../../../ease/i18n/zh/README.md) បញ្ចូលពី `../ease/_.js` តាមតម្រូវការ
