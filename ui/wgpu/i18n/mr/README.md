# हलका WebGPU रनटाइम प्रिमिटिव्ह्स

WebC 3D मालमत्तेसाठी हलका WebGPU रनटाइम मूलभूत. शुद्ध JS मॉड्यूल, स्टाइल नाही, डेमो नाही, फाईलनिष्प्रथ मपोर्ट आणि ट्री-शेकिंग अनुकूलन समर्थित. निर्देशिका जबाबदारीनुसार तीन स्तरांत विभागली: मुळा स्तरावरचे मुख्य रनटाइम, `geo/` भूमिती आणि मार्ग, `draft/` आरेख, रंगपट्टिका आणि शेडर टुके.

## मुख्य रनटाइम (मुळा स्तर)

- `_.js`: `mount(host, init)` (अ‍ॅड‍ाप्टर, डिव्हाइस, डिव्हाइस-हानी, असिंक्रोनस किउलाईव्ह, `onLeave` सुरक्षा-जाळ आणि इडेमपॉटंट अनमाउंट व्यवस्थापन) आणि `observe(host, onState)` (व्ह्यूपोर्ट दृश्यता, पेज-लपविणे, स्केलिंग आणि कमी-गतिशीलता परिणाम यांचे एकत्रित श्रवण) निर्यात करते
- `scope.js`: LIFO संसाधन-स्कोप कारखाना निर्यात करते, `[own, slot, dispose, guard]` परतावा देते; असिंक्रोनस इनिशियलाइझेशन-अयशस्वी रोलबॅक, बदलशील एक-संसाधन स्लॉट बदल-मुक्ती आणि अनमाउंटनंतर नवीन संसाधनाचे तत्काळ विनाश हे एकत्रित संभालित करते
- `loop.js`: ड्राइव्ह-लूप आणि `READY`, `SKIP`, `STOP`, `NEXT` स्थिरांक निर्यात करते; `requestAnimationFrame`, निद्रा-टाइमर जागणी, कमी-गतिशीलता विराम (`pause_reduced` द्वारे स्पष्टपणे बंद करता येते) आणि सज्ज-स्थिती बदल यांचे एकत्रित व्यवस्थापन
- `point.js`: `pointHost`, `pointDoc`, `ndcOf` आणि `pointNdc` निर्यात करते; `dom/point.js` वर आधारित वैश्विक पॉइंटर-इव्हेंट्स पुनर्वापरते, प्रतिफ्रेम एकाच लेआउट-वाचनात एकत्रीकरण आणि ब्लर, प्रस्थान, व्ह्यूपोर्ट-बदल रीसेट यांचे एकत्रित संभालन
- `gpu.js` : `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (बाइट संख्या दिलास फक्त allocation, डेटा दिलास upload देखील), `frameMake` (बाँड 0 चे uniform आणि एकदाचे submission shared), `attachMake`, `textureMake` (upload अपयशी ठरल्यास texture स्वयंचलित नष्ट होते), `canvasRelease` (स्थायी 2D canvas शून्य करून WebKit ला वेळेवर memory release होण्यास मदत), `pixelScale`, `dirtySync`, `canvasSize` आणि `contextInit` निर्यात
- `pipeline.js` : `ADDITIVE`, `solidPipeline` (multi-sample depth pipeline), `flatPipeline` (buffer-रहित single-sample flat pipeline) आणि `quadPipeline` (single-sample particle/full-screen triangle-strip pipeline; opaque output false दिलास blending बंद) निर्यात
- `solid.js`: एकल-इंडेक्स ग्रिड (एकाच `GPUBuffer` मध्ये एकत्रीकरण) आणि एकल uniform ब्लॉकचे मल्टीपल-सॅम्पलिंग रेंडरिंग-चॅनेल; अंतर्गत `scope.js` द्वारे इनिशियलाइझेशन-रोलबॅक आणि इडेमपॉटंट-मुक्ती सुनिश्चित, `[draw, stop, drop]` परतावा
- `target.js` : शुद्ध 2D canvas साठी `flatTarget` वापरा, depth attachment alloc न करता. 3D canvas ले reusable color आणि depth attachments च्या व्यवस्थापन करते, single-sample असताना थेट canvas मध्ये लिहिणे आणि फक्त depth attachment alloc करते, flat टप्पा किंवा size बदल झाल्यास स्वयंचलित release आणि rebuild करते, allocation अपयशी ठरल्यास आधी बनवलेले attachments स्वयंचलित rollback करते
- नोड ऑफस्क्रीन आणि पेज-अनलोड संयुक्त श्रवण `onDetach`, `onLeave` — [dom](../../../dom/i18n/zh/README.md) मधील `detach.js` पहा

## भूमिती आणि मार्ग (`geo/`)

- `geo/strip.js`: डीजेरेरेट-त्रिकोणांनी ट्रायँगल-स्ट्रिप जोडणी; Safari मध्ये `0xffff` रीस्टार्ट-इंडेक्स भेटल्यास संपूर्ण ड्रॉ टाकून द्याव्याच्या त्रुटीपासून वाचती
- `geo/svgPath.js`: `strokePath`, `tracePath`, `contourSpans` आणि `extrudeRibs` निर्यात — 3D वायरफ्रेम-ओवरलेअवर सिल्हूट-स्ट्रोक आणि एक्सट्रूजन-जोडणी पुनर्वापरासाठी
- `geo/pen.js`: 16×16 सहाइंशीतिंक लेखन-क्रिया-मार्ग प्रक्षेपण आणि लागू-स्ट्रोक ओव्हरलॅप-अंतराल गणना `writingSpan(from, to)` निर्यात करते

## आरेख आणि शेडर टुके (`draft/`)

- `draft/_.js`: शेअर केलेला ड्राफ्टिंग कालावधी `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, शेअर केलेली एक्सट्रूज़न वक्रे (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), द्रवपृष्ठावरील लहरी (`MENISCUS`), सब-पिक्सेल तिरकेरी रेषा (`HATCH`), पातळ स्पेसर शेडिंग (`SPACER`), कडा रेखणे (`PEN`), विश्लेषणात्मक रेषाखंड (`SEGMENT`), क्रॉस-अक्ष (`AXES`), इंजिनियरिंग ग्रिड (`GRID`), द्रवपृष्ठ भराई (`LIQUID_FILL`), संपर्क छाया (`CONTACT_SHADOW`) आणि जुळणारी अरुंद कडा-फेड (`SEAM_FADE`) यांचे एकसंध एक्सपोर्ट
- `draft/stack.js`: शुद्ध-गणना स्टॅक-प्रेशर फलन `stackPress` निर्यात करते; वरून-खाली क्रमाने `[lower, upper, cap, impact]` नेट-अंतर आणि डॅम्पेड-संपर्क-आघात गणना, 3D लोगो व लेखन-प्रेश-फिटिंग पुनर्वापरासाठी
- `draft/letter.js`: लोगो व 3D-लेखन पॅरामीटर-ऑफसेट (`YAW` ते `PALETTE`), `paramsMake()`, `wordTheme()` आणि `themeApply()`, तसेच लहरी, फोकस व ऑफसेट-टाइमिंग स्थिरांक
- `draft/enamel.js`: सामायिक लेटरिंग-रंग, सिकांशन-रेषा व उत्ताची WGSL टुके निर्यात, [3D लोगो](../../../Word3d/i18n/zh/README.md) व [3D लेखन](../../../Text3d/i18n/zh/README.md) पुनर्वापरासाठी
- `draft/wgsl.js`: सामायिक शेडर-टुके `ROTATE` आणि `BAND` निर्यात
- अॅनिमेशन प्रगती, रेडियन स्थिरांक आणि फॉलो फंक्शन [ease](../../../ease/i18n/zh/README.md) मध्ये पहा, आवश्यकतेनुसार `../ease/_.js` वरून आयात करा
