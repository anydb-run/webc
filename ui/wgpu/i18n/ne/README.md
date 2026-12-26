# हल्का WebGPU रनटाइम मूल सञ्चालन

WebC 3D asset को लागि हल्का WebGPU runtime primitive। शुद्ध JS module, स्टाइल वा demonstration छैन, file-by-file direct import र tree-shaking optimization को समर्थन छ। Directory जिम्मेवारी अनुसार तीन तहमा विभाजित छ: root तह core runtime, `geo/` ज्यामिति र path, `draft/` drafting, color palette र shader snippet।

## Core Runtime (Root तह)

- `_.js`: `mount(host, init)` (adapter, device, device loss, async keepalive, `onLeave` safety net र idempotent unmount व्यवस्थापन) र `observe(host, onState)` (viewport visibility, page hidden, zoom र reduced motion एकत्रित monitor) export गर्छ
- `scope.js`: LIFO resource scope factory export गर्छ, `[own, slot, dispose, guard]` फर्काउँछ, async initialization failure rollback, mutable single-resource slot replacement release र unmount पछि नयाँ resource को तुरुन्तै destroy एकत्रित handle गर्छ
- `loop.js`: driver loop र `READY`, `SKIP`, `STOP`, `NEXT` constant export गर्छ, `requestAnimationFrame`, sleep timer wake-up, reduced motion pause (`pause_reduced` द्वारा explicit disable सम्भव) र ready state toggle एकत्रित manage गर्छ
- `point.js`: `pointHost`, `pointDoc`, `ndcOf` र `pointNdc` export गर्छ, `dom/point.js` मा आधारित global pointer event reuse गर्छ, प्रति frame single layout read मा merge गर्छ र focus loss, leave र viewport change reset एकत्रित handle गर्छ
- `gpu.js`: `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`, `attachMake`, `textureMake` (upload failure मा automatic texture destroy), `canvasRelease` (temp 2D canvas zero गर्न WebKit को timely GC प्रेरणा गर्न), `pixelScale`, `dirtySync`, `canvasSize` र `contextInit` export गर्छ
- `pipeline.js`: `ADDITIVE`, `solidPipeline` (मल्टिप्ल-सैंपल डेप्थ पाइपलाइन), `flatPipeline` (बफररहित सिंगल-सैंपल प्लेन पाइपलाइन) र `quadPipeline` (सिंगल-सैंपल पार्टिकल/फुल-स्क्रिन ट्राइएंगल-स्ट्रिप पाइपलाइन) एक्सपोर्ट गर्छ
- `solid.js`: single index mesh (एक `GPUBuffer` मा merge) र single uniform block को multisample render pass encapsulate गर्छ, भित्र `scope.js` मार्फत initialization rollback र idempotent release सुनिश्चित गर्छ, `[draw, stop, drop]` फर्काउँछ
- `target.js`: reusable multisample color/depth attachment manage गर्छ, flat phase मा प्रवेश वा size change मा automatic release र rebuild गर्छ, allocation failure मा already-built attachment automatic rollback गर्छ
- Node off-screen र page unload संयोजन monitor `onDetach`, `onLeave` — [dom](../../../dom/i18n/zh/README.md) को `detach.js` हेर्नुहोस्

## ज्यामिति र Path (`geo/`)

- `geo/strip.js`: degenerate triangle प्रयोग गरी triangle strip assemble गर्छ, Safari ले `0xffff` restart index भेट्टाएर सम्पूर्ण draw discard हुने समस्याबाट बच्न
- `geo/svgPath.js`: `strokePath`, `tracePath`, `contourSpans` र `extrudeRibs` export गर्छ, 3D wireframe overlay layer ले contour stroke र extrusion rib reuse गर्न
- `geo/pen.js`: 16×16 hex stroke-order path projection र adjacent stroke overlap interval compute `writingSpan(from, to)` export गर्छ

## Drafting र Shader Snippet (`draft/`)

- `draft/_.js`: shared drafting duration `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `TILT_BASE`, `TILT_SPAN`, `TILT_SETTLE`, `TILT_BACK`, `OBLIQUE_ANGLE`, `obliqueOffset`, `draftTrack`, shared extrusion curve (`EXTRUDE_START`, `EXTRUDE_END`, `extrusion`, `EXTRUSION`), meniscus ripple (`MENISCUS`), sub-pixel hatch (`HATCH`), thin spacer shading (`SPACER`), outline stroke (`PEN`), analysis segment (`SEGMENT`), cross axes (`AXES`), engineering grid (`GRID`), liquid fill (`LIQUID_FILL`), contact shadow (`CONTACT_SHADOW`) र tight narrow seam fade (`SEAM_FADE`) एकत्रित export गर्छ
- `draft/stack.js`: pure-compute stack press function `stackPress` export गर्छ, top-to-bottom क्रममा `[lower, upper, cap, impact]` net gap र damped contact impact compute गर्छ, 3D badge र text press-reuse को लागि
- `draft/letter.js`: wordmark र 3D text को parameter offset (`YAW` देखि `PALETTE`), `paramsMake()`, `wordTheme()` र `themeApply()`, साथै wave, focus र stagger constant एकत्रित गर्छ
- `draft/enamel.js`: shared face shading, section line र lift WGSL snippet export गर्छ, [3D wordmark](../../../Word3d/i18n/zh/README.md) र [3D text](../../../Text3d/i18n/zh/README.md) reuse को लागि
- `draft/wgsl.js`: shared shader snippet `ROTATE` र `BAND` export गर्छ
- एनिमेसन प्रगति, रेडियन स्थिरांक र फलो फञ्कन [ease](../../../ease/i18n/zh/README.md) मा हेर्नुहोस्; `../ease/_.js` बाट आवश्यकताअनुसार import गर्नुहोस्
