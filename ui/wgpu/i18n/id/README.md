# Primitif Runtime WebGPU Ringan

Primitif runtime WebGPU ringan untuk aset WebC 3D. Modul JS murni, tanpa styling dan tanpa demo, mendukung impor langsung per file dan tree-shaking. Direktori terbagi menjadi tiga lapisan berdasarkan tanggung jawab: runtime inti di lapisan akar, `geo/` geometri dan path, `draft/` drafting, palet warna, dan fragmen shader.

## Runtime Inti (Lapisan Akar)

- `_.js`: mengekspor `mount(host, init)` (mengelola adapter, perangkat, perangkat hilang, keepalive asinkron, safety net `onLeave`, dan unmount idempoten) dan `observe(host, onState)` (mendengarkan secara terpadu visibilitas viewport, halaman tersembunyi, skala, dan pengurangan efek dinamis)
- `scope.js`: mengekspor pabrik scope sumber daya LIFO, mengembalikan `[own, slot, dispose, guard]`, menangani secara terpadu rollback kegagalan inisialisasi asinkron, pelepasan penggantian slot sumber daya tunggal yang dapat diubah, dan penghancuran sumber daya baru segera setelah unmount
- `loop.js`: mengekspor loop penggerak dan konstanta `READY`, `SKIP`, `STOP`, `NEXT`, mengelola secara terpadu `requestAnimationFrame`, wake-up timer tidur, jeda efek dinamis yang dikurangi (dapat dimatikan secara eksplisit melalui `pause_reduced`), dan pergantian status siap
- `point.js`: mengekspor `pointHost`, `pointDoc`, `ndcOf`, dan `pointNdc`; berdasarkan `dom/point.js` untuk memanfaatkan ulang global pointer events, setiap frame digabungkan menjadi satu baca layout, dan menangani secara terpadu reset hilangnya fokus, keluar, dan perubahan viewport
- `gpu.js`: mengekspor `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`, `attachMake`, `textureMake` (penghancuran otomatis tekstur saat kegagalan upload),
- `pipeline.js`: mengekspor `ADDITIVE`, `solidPipeline` (pipelinedalaman multisampel), `flatPipeline` (pipelinedataran satu-sampel tanpa buffer), dan `quadPipeline` (pipelinedelta-strip partikel/layar-penuh satu-sampel)
- `solid.js`: mengenkapsulasi channel rendering multisample dari grid single-index (digabung menjadi satu `GPUBuffer`) dan satu uniform block, dengan jaminan rollback inisialisasi dan pembebasan idempoten melalui `scope.js`, mengembalikan `[draw, stop, drop]`
- `target.js`: mengelola attachment warna/kealaman multisample yang dapat digunakan ulang, secara otomatis dilepas dan dibangun ulang saat memasuki fase plane atau saat dimensi berubah, dan melakukan rollback otomatis attachment yang telah dibuat saat alokasi gagal
- Listener komposit untuk offscreen node dan pelepasan halaman `onDetach`, `onLeave` lihat `detach.js` di [dom](../../../dom/i18n/zh/README.md)

## Geometri dan Path (`geo/`)

- `geo/strip.js`: merangkai strip segitiga melalui segitiga degenerasi, menghindari masalah Safari yang mengreset indeks dan membuang seluruh draw call saat menemui `0xffff`
- `geo/svgPath.js`: mengekspor `strokePath`, `tracePath`, `contourSpans`, dan `extrudeRibs` untuk digunakan ulang oleh lapisan overlay wireframe 3D guna stroke kontur dan garis ekstrusi
- `geo/pen.js`: mengekspor proyeksi path urutan pena heksadesimal 16×16 dan perhitungan interval tumpang tindih goresan adjasen `writingSpan(from, to)`

## Drafting dan Fragment Shader (`draft/`)

- `draft/_.js`: mengekspor secara terpadu durasi drafting bersama `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `TILT_BASE`, `TILT_SPAN`, `TILT_SETTLE`, `TILT_BACK`, `OBLIQUE_ANGLE`, `obliqueOffset`, `draftTrack`, kurva ekstrusi bersama (`EXTRUDE_START`, `EXTRUDE_END`, `extrusion`, `EXTRUSION`), riak permukaan cairan (`MENISCUS`), garis miring sub-piksel (`HATCH`), pengisian spacer tipis (`SPACER`), stroke (`PEN`), segmen analisis (`SEGMENT`), sumbu silang (`AXES`), grid teknik (`GRID`), pengisian cairan (`LIQUID_FILL`), bayangan kontak (`CONTACT_SHADOW`), dan fade tepi sempit (`SEAM_FADE`)
- `draft/stack.js`: mengekspor fungsi tumpukan tekanan komputasi murni `stackPress`, menghitung jarak bersih dan dampak kontak teredam `[lower, upper, cap, impact]` dari atas ke bawah, untuk digunakan ulang oleh logo 3D dan teks 3D
- `draft/letter.js`: mengeser parameter untuk logo huruf dan teks 3D (`YAW` hingga `PALETTE`), `paramsMake()`, `wordTheme()`, dan `themeApply()`, serta konstanta gelombang, fokus, dan offset fase
- `draft/enamel.js`: mengekspor fragment WGSL bersama untuk pewarnaan permukaan huruf, garis penampang, dan elevasi, untuk digunakan ulang oleh [Logo Huruf 3D](../../../Word3d/i18n/zh/README.md) dan [Teks 3D](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: mengekspor fragment shader bersama `ROTATE` dan `BAND`
- Progres animasi, konstan busur, dan fungsi pengikut, lihat [ease](../../../ease/i18n/zh/README.md); diimpor sesuai kebutuhan dari `../ease/_.js`
