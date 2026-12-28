# Primitive Masa Laksanaan WebGPU Ringan

Asas runtime WebGPU ringan untuk aset 3D WebC. Modul JS tulen, tanpa gaya atau demo, menyokong import langsung mengikut fail dan pengoptimuman tree-shaking. Direktori dibahagikan kepada tiga lapisan mengikut tanggungjawab: runtime teras lapisan akar, `geo/` geometri dan laluan, `draft/` drafting, palat warna dan petak shader.

## Runtime Teras (Lapisan Akar)

- `_.js`: Eksport `mount(host, init)` (urusan adapter, peranti, kehilangan peranti, penjagaan hayat asimptik, jaring keselamatan `onLeave` dan nyahpasang idempoten) dan `observe(host, onState)` (pemantauan seragam kebolehlihatan viewport, halaman tersembunyi, penskalaan dan kesan dinamik teredam)
- `scope.js`: Eksport kilang skop sumber LIFO, kembali `[own, slot, dispose, guard]`, urus secara seragam rollback kegagalan inisialisasi asimptik, pelepasan slot sumber tunggal boleh ubah dan pemusnahan segera sumber baharu selepas nyahpasang
- `loop.js`: Eksport kitaran pendorong dan pemalar `READY`, `SKIP`, `STOP`, `NEXT`, urus secara seragam `requestAnimationFrame`, pembangkitan pengesat tidur, jeda kesan dinamik teredam (boleh dimatikan secara eksplisit melalui `pause_reduced`) dan pertukaran status sedia
- `point.js`: Eksport `pointHost`, `pointDoc`, `ndcOf` dan `pointNdc`, berdasarkan `dom/point.js` untuk mengulang guna acara pointer global, gabung setiap bingkai menjadi bacaan susun atur tunggal dan proses secara seragam kehilangan fokus, meninggalkan dan reset perubahan viewport
- `gpu.js`: mengeksport `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (apabila diberi bilangan bait, peruntukkan sahaja; apabila diberi data, muat naik serentak), `frameMake` (kongsi uniform terikat 0 dan satu penyerahan), `attachMake`, `textureMake` (musnah tekstur secara automatik jika muat naik gagal), `canvasRelease` (sifarkan kanvas 2D sementara untuk mendorong WebKit memulangkannya dengan segera), `pixelScale`, `dirtySync`, `canvasSize` dan `contextInit`
- `pipeline.js`: mengeksport `ADDITIVE`, `solidPipeline` (saluran paip kedalaman berbilang pensampelan), `flatPipeline` (saluran paip satah pensampelan tunggal tanpa penimbal) dan `quadPipeline` (saluran paip zarah/pita segi tiga skrin penuh pensampelan tunggal; hantar false untuk output legap bagi mematikan pencampuran)
- `solid.js`: Pempunggan laluan grid indeks tunggal (digabungkan sebagai `GPUBuffer` tunggal) dan saluran lakaran multipepel dengan blok uniform tunggal, urus secara dalaman melalui `scope.js` untuk menjamin rollback inisialisasi dan pelepasan idempoten, kembali `[draw, stop, drop]`
- `target.js`: kanvas 2D tulen menggunakan `flatTarget` dan tidak memperuntukkan lampiran kedalaman. Kanvas 3D mengurus lampiran warna dan kedalaman yang boleh diguna semula; semasa pensampelan tunggal, tulis terus ke kanvas dan hanya peruntukkan lampiran kedalaman; apabila memasuki fasa satah atau saiz berubah, lepaskan dan bina semula secara automatik; jika peruntukan gagal, gulung balik lampiran yang telah dibina secara automatik
- Pemantauan gabungan nod tidak di skrin dan nyahpasang halaman `onDetach`, `onLeave` lihat `detach.js` di [dom](../../../dom/i18n/zh/README.md)

## Geometri dan Laluan (`geo/`)

- `geo/strip.js`: Menggabungkan jalur segi tiga melalui segi tiga terdegenerasi, mengelakkan masalah Safari yang membuang keseluruhan lukisan apabila indeks bermula semula pada `0xffff`
- `geo/svgPath.js`: Eksport `strokePath`, `tracePath`, `contourSpans` dan `extrudeRibs`, untuk diguna semula oleh lapisan tindih rangka wayar 3D bagi garisan kontur dan sambungan ekstrusi
- `geo/pen.js`: Eksport unjuran laluan urutan pen hexadesimal 16×16 dan pengiraan selapan tindihan strok bersebelahan `writingSpan(from, to)`

## Drafting dan Petak Shader (`draft/`)

- `draft/_.js`: Mengeksport secara seragam tempoh pemetaan bersama `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, lengkung ekstrusi bersama (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), riak permukaan cecair (`MENISCUS`), garisan serpihan subpiksel (`HATCH`), pewarnaan lapisan nipis (`SPACER`), garisan luar (`PEN`), segmen analisis (`SEGMENT`), paksi koordinat silang (`AXES`), grid kejuruteraan (`GRID`), isian permukaan cecair (`LIQUID_FILL`), bayang-bayang sentuhan (`CONTACT_SHADOW`), dan penyatuan tepi sempit (`SEAM_FADE`)
- `draft/stack.js`: Eksport fungsi pengiraan tumpuan tekanan tulen `stackPress`, mengira `[lower, upper, cap, impact]` jarak bersih dan impak sentuhan beredam mengikut susunan atas ke bawah, untuk diguna semula oleh lencana 3D dan penyatuan teks
- `draft/letter.js`: Seragam peleset parameter logo huruf dan teks 3D (dari `YAW` hingga `PALETTE`), `paramsMake()`, `wordTheme()` dan `themeApply()`, serta pemalar gelombang, fokus dan fasa silang
- `draft/enamel.js`: Eksport petak WGSL pewarnaan permukaan huruf, garis pepenjuru dan peninggian dikongsi, untuk diguna semula oleh [Logo Huruf 3D](../../../Word3d/i18n/zh/README.md) dan [Teks 3D](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: Eksport petak shader dikongsi `ROTATE` dan `BAND`
- Animasi kemajuan, pemalar radian, dan fungsi pengikutan terdapat di [ease](../../../ease/i18n/zh/README.md), diimport dari `../ease/_.js` mengikut keperluan
