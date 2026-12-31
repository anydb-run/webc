# បដិសណ្ឋារកម្មមូលដ្ឋានស្រាល ពេលជ្រាប WebGPU

ប្រាម runtime ដ៏ស្រាលសម្រាប់កំណត់ស្នាដ៌ WebC 3D។ ម៉ូឌុល JS ទាំងស្រុង គ្មានស្តាយល គ្មានការបង្ហាញ គាំទ្រការនាំចូលតាមឯកសារដោយផ្ទាល់ និងការបង្រួម tree-shaking។ ថតបែងចែកតាមតួលេខវិស័យជាបីស្រទាប់៖ ស្រទាប់ឈាស runtime មូលដ្ឋាន, `geo/` geometry និង path, `draft/` drafting palette និង fragment កំពត។

## Runtime មូលដ្ឋាន (ស្រទាប់ឈាស)

- `_.js`៖ បញ្ចេញ `mount(host, init)` (គ្រប់គ្រង adapter, device, ការបាត់ device, ការរក្សាភាពរស់, បង្គារសុវត្ថិភាព `onLeave` និងការដោះលែង idempotent) និង `observe(host, onState)` (ការស្លាប់ឮរួម viewport ដែលមើលឃើញ, ទំព័រលាក់, ការពង្រីក និង reduced motion)
- `scope.js`៖ បញ្ចេញការបង្កើត scope តម្រូវការ LIFO, ត្រឡប់ `[own, slot, dispose, guard]`, ដោះស្រាយរួម rollback ពេល initialization បាត់បង់, ការជំនួស និងដោះលែង slot តម្រូវការតែមួយដែលអាចផ្លាស់ប្តូរ ព្រមទាំងការបំផ្លាញដោយភ្លាមៗក្នុងតម្រូវការថ្មីបន្ទាប់ពីការដោះលែង
- `loop.js`៖ បញ្ចេញ loop ចលរុញ និង constant `READY`, `SKIP`, `STOP`, `NEXT`, គ្រប់គ្រងរួម `requestAnimationFrame`, ការ توق timer អង្រែ, reduced motion ផ្អាក (អាចបិទដោយ `pause_reduced` ឱ្យច្បាស់) និងការប្តូរ status ត្រៀមរួច
- `point.js`៖ បញ្ចេញ `pointHost`, `pointDoc`, `ndcOf` និង `pointNdc`, ផ្អែកលើ `dom/point.js` ប្រើឡើងវិញ pointer ព្រឹត្តការណ៍ទូទៅ, រៀបបញ្ចូលរាល់ frame ជាការអាន layout ម្តង់ ហើយដោះស្រាយរួម ការបាត់ focus, ការចេញ និងការ reset ពេល viewport ផ្លាស់ប្តូរ
- `gpu.js`៖ បង្ហាញ `SAMPLES`、`DEPTH`、`INDEX_FORMAT`、`STRIDE`、`OVER`、`bufferMake`（pass ចំនួន bytes គ្រាន់ allocate ប៉ុណ្ណោះ pass ទិន្នន័យ នឹង upload ផងដែរ）、`frameMake`（ចែករំលែក binding 0 នៃ uniform និង single submit）、`attachMake`、`textureMake`（បើ upload បរាជ័យ នឹង destroy texture ដោយស្វ័យប្រវត្តិ）、`canvasRelease`（zero out canvas ពីរវិមាត្របណ្ដោះអាសន្ន ដើម្បីរុញ WebKit ឱ្យ reclaim ទាន់ពេល）、`pixelScale`、`dirtySync`、`canvasSize` មែន `contextInit`
- `pipeline.js`៖ បង្ហាញ `ADDITIVE`、`solidPipeline`（pipeline ជម្រៅ multi-sample）、`flatPipeline`（pipeline រាប single-sample មិនប្រើ buffer）មែន `quadPipeline`（pipeline ភាគល្អិត/fullscreen triangle strip single-sample បើ opaque output pass false នឹង disable blending）
- `solid.js`៖ រៀបរាប់ render pass ច្រើន sample នៃ mesh មួយ index (រួបរួមជា `GPUBuffer` តែមួយ) និង uniform block តែមួយ, ក្នុងខាងតាមរយៈ `scope.js` ធានា rollback initialization និងការដោះលែង idempotent, ត្រឡប់ `[draw, stop, drop]`
- `target.js`៖ canvas ពីរវិមាត្រសុទ្ធ ប្រើ `flatTarget` មិន allocate attachment ជម្រៅទេ។ canvas បីវិមាត្រ គ្រប់គ្រង attachment ពណ៌ និង attachment ជម្រៅ ដែលអាច reuse បាន ពេល single-sample សរសេរ direct ទៅ canvas តែ allocate attachment ជម្រៅប៉ុណ្ណោះ ពេលចូល flat stage ឬ size ផ្លាស់ប្តូរ នឹង release និង rebuild ដោយស្វ័យប្រវត្តិ បើ allocate បរាជ័យ នឹង rollback attachment ដែលបាន build រួច ដោយស្វ័យប្រវត្តិ
- ការស្លាប់ឮរួម node ចេញពី screen និង page unmount `onDetach`, `onLeave` មើល [dom](../../../dom/i18n/zh/README.md) ក្នុង `detach.js`

## Geometry និង path (`geo/`)

- `geo/strip.js`៖ បង្កើត triangle strip ដោយប្រើ triangle សម្មាស, ជៀសវាងបញ្ហា Safari នៅពេលជួប `0xffff` restart index បាត់បង់ draw call ទាំងមូល
- `geo/svgPath.js`៖ បញ្ចេញ `strokePath`, `tracePath`, `contourSpans` និង `extrudeRibs`, ផ្តល់ឱ្យ wireframe overlay 3D ប្រើឡើងវិញ contour stroke និង extrusion connecting lines
- `geo/pen.js`៖ បញ្ចេញ 16×16 hex stroke order path projection និងការគណនាចន្លោះ overlap នៃ stroke ជិតគ្នា `writingSpan(from, to)`

## Drafting និង fragment កំពត (`draft/`)

- `draft/_.js`៖ នាំចេញជាឯកភាពនូវរយៈពេលគូររូបចែករំលែក `DRAFT_DURATION`、`SPACER_RATIO`、`ASSEMBLY_TILT`、`ASSEMBLY_YAW`、`obliqueOffset`、`draftTrack`、ខ្សែកោងបង្កើនទំហំចែករំលែក（`EXTRUDE_START`、`EXTRUDE_END`、`EXTRUSION`）、រលកលើផ្ទៃរាវ（`MENISCUS`）、ខ្សែបញ្ឈរក្រោមកម្រិតបិКСЕЛ（`HATCH`）、ការផ្តល់ពណ៌ស្រទាប់ស្តើង（`SPACER`）、ការគូរខ្សែក្រៅ（`PEN`）、ខ្សែបន្ទាត់វិភាគ（`SEGMENT`）、អ័ក្សកូអរដោនេឈើឆ្កាង（`AXES`）、បណ្តាញវិស្វកម្ម（`GRID`）、ការបំពេញផ្ទៃរាវ（`LIQUID_FILL`）、ស្រមោលប៉ះ（`CONTACT_SHADOW`） និងការងងឹតច្រកជិតស្និទ្ធ（`SEAM_FADE`）
- `draft/stack.js`៖ បញ្ចេញ function stack បន្ទាប់ `stackPress` គ្រាន់តែគណនា, គណនា `[lower, upper, cap, impact]` clearance អស់ និង contact impact កាត់ damping តាមបន្ទាប់ ពីលើចុះក្រោម, ផ្តល់ឱ្យ 3D logo និង letterpress ប្រើឡើងវិញ
- `draft/letter.js`៖ បង្រួបបង្រួម parameter offset នៃ logo និង letter 3D (`YAW` ដល់ `PALETTE`), `paramsMake()`, `wordTheme()` និង `themeApply()`, ព្រមទាំង constant រលក, focus និង stagger
- `draft/enamel.js`៖ បញ្ចេញ fragment WGSL ចែករំដោះ letter ពណ៌, បន្ទាត់ cross-section និង raise, ផ្តល់ឱ្យ [logo 3D](../../../Word3d/i18n/zh/README.md) និង [letter 3D](../../../Text3d/i18n/zh/README.md) ប្រើឡើងវិញ
- `draft/wgsl.js`៖ បញ្ចេញ fragment កំពត ចែករំដោះ `ROTATE` និង `BAND`
- ការដើរទំនីរ ថេររ៉ាដ្យាន និងមុខងារតាមដាន មើល [ease](../../../ease/i18n/zh/README.md) បញ្ចូលពី `../ease/_.js` តាមតម្រូវការ
