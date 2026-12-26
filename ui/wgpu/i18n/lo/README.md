# ຕົ້ນສະບັບການດຳເນີນງານ WebGPU ລັງນ້ອຍ

ຄຸມຕົ້ນຊີກຸນ runtime WebGPU ເບົາສະບາຍສຳລັບອະສັດ 3D ຂອງ WebC. ໂມດູນ JS ດຽວໆ, ບໍ່ມີ style ບໍ່ມີ demo, ຮອງຮັບການນຳເຂົ້າໄຟລ໌ໂດຍກົງ ແລະ tree-shaking. ໂຟເດີແບ່ງຕາມຄວາມຮັບຜິດຊອບເປັນ 3 ຊັ້ນ: ຊັ້ນຮາກເປັນ runtime ເຊີ້ນໃຈ, `geo/` ເປັນ geometry ແລະ path, `draft/` ເປັນ drafting, palette ແລະ shader snippet.

## Runtime ເຊີ້ນໃຈ (ຊັ້ນຮາກ)

- `_.js`: ອອກສົ່ງ `mount(host, init)` (ບໍລິຫານ adapter, device, device loss, async keep-alive, `onLeave` safety net ແລະ idempotent unmount) ແລະ `observe(host, onState)` (ຟັງ viewport visibility, page hidden, scale ແລະ reduced motion ເປັນແຜນດຽວ)
- `scope.js`: ອຸປະກອນ factory ສຳລັບ resource scope ໃບ LIFO, ກັບຄືນ `[own, slot, dispose, guard]`, ພັດການ rollback ເວລາ async init ເສຍຫາຍ, ການ release slot ຂອງ mutable resource ດຽວ ເວລາ replace, ແລະ ການ destroy resource ໃໝ່ທັນທີຫຼັງ unmount
- `loop.js`: ອອກສົ່ງ drive loop ແລະ constants `READY`, `SKIP`, `STOP`, `NEXT`, ບໍລິຫານ `requestAnimationFrame`, ການຕື່ນຕາມ sleep timer, pause ພາຍໃດ reduced motion (ສາມາດປິດໄດ້ໂດຍ explicit ແລ້ວ `pause_reduced`) ແລະ ການປ່ຽນ state ready ເປັນແຜນດຽວ
- `point.js`: ອອກສົ່ງ `pointHost`, `pointDoc`, `ndcOf` ແລະ `pointNdc`, ຕັ້ງอยู่บน `dom/point.js` reuse global pointer events, ພົ່ມລວມເປັນ single layout read ຕໍ່ frame ແລະ ພັດການ blur, leave ແລະ viewport change reset ເປັນແຜນດຽວ
- `gpu.js`: ອອກສົ່ງ `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`, `attachMake`, `textureMake` (auto-destroy texture ເວລາ upload ເສຍຫາຍ), `canvasRelease` (reset temporary 2D canvas ເປັນ zero ເພື່ອຊ່ວຍ WebKit reclaim ໄວ), `pixelScale`, `dirtySync`, `canvasSize` ແລະ `contextInit`
- `pipeline.js` ນຳອອກ `ADDITIVE`, `solidPipeline` (ແປ່ນຄວາມເລິກຫຼາຍຕົວຢ່າງ), `flatPipeline` (ແປ່ນໜ້າບຽນຕົວຢ່າງດຽວບໍ່ມີບັອຟເຈີ) ແລະ `quadPipeline` (ແປ່ນອະນຸພາກ/ທົ່ວໜ້າຈໍຕົວຢ່າງດຽວ)
- `solid.js`: ລັບ index mesh ດຽວ (merge ເປັນ single `GPUBuffer`) ແລະ MSAA render pass ທີ່ມີ single uniform block, ໃຊ້ `scope.js` ໃນເພື່ອ init rollback ແລະ idempotent release, ກັບຄືນ `[draw, stop, drop]`
- `target.js`: ບໍລິຫານ MSAA color/depth attachment ທີ່ reuse ໄດ້, auto release ແລະ rebuild ເວລາເຂົ້າ planar phase ຫຼື size ປ່ຽນ, auto rollback attachment ທີ່ກຳລັງ build ເວລາ allocation ເສຍຫາຍ
- Node offscreen ແລະ page unload ປະກອບ listener `onDetach`, `onLeave` ເບິ່ງ [dom](../../../dom/i18n/zh/README.md) `detach.js`

## Geometry ແລະ Path (`geo/`)

- `geo/strip.js`: ສ້າງ triangle strip ດ້ວຍ degenerate triangles, ຊີ້ງວັງປັນຫາ Safari ທີ່ເຫັນ `0xffff` ເຮັດໃຫ້ restart index ແລ້ວ discard ການ draw ທັງໝົດ
- `geo/svgPath.js`: ອອກສົ່ງ `strokePath`, `tracePath`, `contourSpans` ແລະ `extrudeRibs`, ສະໜັບສະໜູນ 3D wireframe overlay ທີ່ reuse contour stroke ແລະ extrusion ribs
- `geo/pen.js`: ອອກສົ່ງ 16×16 hex pen stroke path projection ແລະ ການຄຳນວນ overlapping intervals ຂອງ adjacent strokes `writingSpan(from, to)`

## Drafting ແລະ Shader Snippets (`draft/`)

- `draft/_.js`: ອອກສົ່ງ shared drafting duration `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `TILT_BASE`, `TILT_SPAN`, `TILT_SETTLE`, `TILT_BACK`, `OBLIQUE_ANGLE`, `obliqueOffset`, `draftTrack`, shared extrusion curve (`EXTRUDE_START`, `EXTRUDE_END`, `extrusion`, `EXTRUSION`), meniscus ripple (`MENISCUS`), subpixel hatching (`HATCH`), thin spacer shading (`SPACER`), stroke (`PEN`), analysis segments (`SEGMENT`), cross axes (`AXES`), engineering grid (`GRID`), liquid fill (`LIQUID_FILL`), contact shadow (`CONTACT_SHADOW`) ແລະ seam fade (`SEAM_FADE`)
- `draft/stack.js`: ອອກສົ່ງ pure computation stacking function `stackPress`, ຄຳນວນ `[lower, upper, cap, impact]` net spacing ແລະ damped contact impact ຕາມ top-to-bottom order, ສະໜັບສະໜູນ 3D badge ແລະ letter press
- `draft/letter.js`: ພວມຕັ້ງ parameter offsets ສຳລັບ logotype ແລະ 3D text (`YAW` ເຖິງ `PALETTE`), `paramsMake()`, `wordTheme()` ແລະ `themeApply()`, ພ້ອມ constants ສຳລັບ wave, focus ແລະ stagger
- `draft/enamel.js`: ອອກສົ່ງ shared enamel shading, profile lines ແລະ lift WGSL snippets, ສະໜັບສະໜູນ [3D logotype](../../../Word3d/i18n/zh/README.md) ແລະ [3D text](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: ອອກສົ່ງ shared shader snippets `ROTATE` ແລະ `BAND`
- ຄວາມຄືບໜ້າຂອງແອນິເມຊັນ, ຄ່າຄົງທີ່ຣາດຽນ ແລະ ຟັງຊັນການຕິດຕາມ ເບິ່ງ [ease](../../../ease/i18n/zh/README.md), ນຳເຂົ້າຕາມຕ້ອງການຈາກ `../ease/_.js`
