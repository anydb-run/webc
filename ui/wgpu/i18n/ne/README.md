# हल्का WebGPU रनटाइम मूल सञ्चालन

WebC 3D asset को लागि हल्का WebGPU runtime primitive। शुद्ध JS module, स्टाइल वा demonstration छैन, file-by-file direct import र tree-shaking optimization को समर्थन छ। Directory जिम्मेवारी अनुसार तीन तहमा विभाजित छ: root तह core runtime, `geo/` ज्यामिति र path, `draft/` drafting, color palette र shader snippet।

## Core Runtime (Root तह)

- `_.js`: `mount(host, init)` (adapter, device, device loss, async keepalive, `onLeave` safety net र idempotent unmount व्यवस्थापन) र `observe(host, onState)` (viewport visibility, page hidden, zoom र reduced motion एकत्रित monitor) export गर्छ
- `scope.js`: LIFO resource scope factory export गर्छ, `[own, slot, dispose, guard]` फर्काउँछ, async initialization failure rollback, mutable single-resource slot replacement release र unmount पछि नयाँ resource को तुरुन्तै destroy एकत्रित handle गर्छ
- `loop.js`: driver loop र `READY`, `SKIP`, `STOP`, `NEXT` constant export गर्छ, `requestAnimationFrame`, sleep timer wake-up, reduced motion pause (`pause_reduced` द्वारा explicit disable सम्भव) र ready state toggle एकत्रित manage गर्छ
- `point.js`: `pointHost`, `pointDoc`, `ndcOf` र `pointNdc` export गर्छ, `dom/point.js` मा आधारित global pointer event reuse गर्छ, प्रति frame single layout read मा merge गर्छ र focus loss, leave र viewport change reset एकत्रित handle गर्छ
- `gpu.js`：`SAMPLES`、`DEPTH`、`INDEX_FORMAT`、`STRIDE`、`OVER`、`bufferMake`（बाइट सङ्ख्या पास गर्दा केवल मेमोरी आवंटन गर्छ, डेटा पास गर्दा एकैसाथ अपलोड पनि गर्छ）、`frameMake`（बिन्डिङ 0 मा साझा uniform र एकपटकमा सबमिट）、`attachMake`、`textureMake`（अपलोड असफल भए स्वचालित रूपमा टेक्सचर नष्ट गर्छ）、`canvasRelease`（WebKit ले समयमै मेमोरी रिकभर गर्न सकोस् भनी अस्थायी 2D क्यानभासलाई शून्यमा सेट गर्छ）、`pixelScale`、`dirtySync`、`canvasSize` र `contextInit` एक्सपोर्ट गर्छ
- `pipeline.js`：`ADDITIVE`、`solidPipeline`（मल्टिपल-स्याम्पलिङ डेप्थ पाइपलाइन）、`flatPipeline`（बफररहित सिङ्गल-स्याम्पलिङ प्लेन पाइपलाइन） र `quadPipeline`（सिङ्गल-स्याम्पलिङ पार्टिकल/फुलस्क्रिन ट्रायङ्गल-स्ट्रिप पाइपलाइन; अपारदर्शी आउटपुटका लागि मिक्सिङ बन्द गर्न false पास गर्नुहोस्） एक्सपोर्ट गर्छ
- `solid.js`: single index mesh (एक `GPUBuffer` मा merge) र single uniform block को multisample render pass encapsulate गर्छ, भित्र `scope.js` मार्फत initialization rollback र idempotent release सुनिश्चित गर्छ, `[draw, stop, drop]` फर्काउँछ
- `target.js`：शुद्ध 2D क्यानभासका लागि `flatTarget` प्रयोग गरिन्छ, डेप्थ अट्याचमेन्ट आवंटन गरिँदैन। 3D क्यानभासले पुनःप्रयोगयोग्य कलर र डेप्थ अट्याचमेन्टहरू व्यवस्थापन गर्छ, सिङ्गल-स्याम्पलिङमा सिधै क्यानभासमा लेख्छ र डेप्थ अट्याचमेन्ट मात्र आवंटन गर्छ; प्लेन चरणमा प्रवेश गर्दा वा साइज परिवर्तन हुँदा स्वचालित रूपमा रिलीज गरी पुनर्निर्माण गर्छ, आवंटन असफल भए पहिले नै निर्माण गरिएका अट्याचमेन्टहरू स्वचालित रूपमा रोलब्याक गर्छ
- Node off-screen र page unload संयोजन monitor `onDetach`, `onLeave` — [dom](../../../dom/i18n/zh/README.md) को `detach.js` हेर्नुहोस्

## ज्यामिति र Path (`geo/`)

- `geo/strip.js`: degenerate triangle प्रयोग गरी triangle strip assemble गर्छ, Safari ले `0xffff` restart index भेट्टाएर सम्पूर्ण draw discard हुने समस्याबाट बच्न
- `geo/svgPath.js`: `strokePath`, `tracePath`, `contourSpans` र `extrudeRibs` export गर्छ, 3D wireframe overlay layer ले contour stroke र extrusion rib reuse गर्न
- `geo/pen.js`: 16×16 hex stroke-order path projection र adjacent stroke overlap interval compute `writingSpan(from, to)` export गर्छ

## Drafting र Shader Snippet (`draft/`)

- `draft/_.js`: साझा ड्राफ्टिङ अवधि `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, साझा एक्स्ट्रुड वक्रहरू (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), तरल सतहका तरङ्गहरू (`MENISCUS`), सब-पिक्सेल तिरछा रेखाहरू (`HATCH`), पातलो स्पेसर शेडिङ (`SPACER`), आउटलाइन (`PEN`), विश्लेषण खण्ड (`SEGMENT`), क्रस एक्सिस (`AXES`), इन्जिनियरिङ ग्रिड (`GRID`), तरल सतह भराइ (`LIQUID_FILL`), सम्पर्क छायाँ (`CONTACT_SHADOW`) र साँघुरो किनारा फेड (`SEAM_FADE`) एकीकृत रूपमा एक्सपोर्ट गर्छ
- `draft/stack.js`: pure-compute stack press function `stackPress` export गर्छ, top-to-bottom क्रममा `[lower, upper, cap, impact]` net gap र damped contact impact compute गर्छ, 3D badge र text press-reuse को लागि
- `draft/letter.js`: wordmark र 3D text को parameter offset (`YAW` देखि `PALETTE`), `paramsMake()`, `wordTheme()` र `themeApply()`, साथै wave, focus र stagger constant एकत्रित गर्छ
- `draft/enamel.js`: shared face shading, section line र lift WGSL snippet export गर्छ, [3D wordmark](../../../Word3d/i18n/zh/README.md) र [3D text](../../../Text3d/i18n/zh/README.md) reuse को लागि
- `draft/wgsl.js`: shared shader snippet `ROTATE` र `BAND` export गर्छ
- एनिमेसन प्रगति, रेडियन स्थिरांक र फलो फञ्कन [ease](../../../ease/i18n/zh/README.md) मा हेर्नुहोस्; `../ease/_.js` बाट आवश्यकताअनुसार import गर्नुहोस्
