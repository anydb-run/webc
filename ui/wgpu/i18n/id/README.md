# Primitif Runtime WebGPU Ringan

Primitif runtime WebGPU ringan untuk aset WebC 3D. Modul JS murni, tanpa styling dan tanpa demo, mendukung impor langsung per file dan tree-shaking. Direktori terbagi menjadi tiga lapisan berdasarkan tanggung jawab: runtime inti di lapisan akar, `geo/` geometri dan path, `draft/` drafting, palet warna, dan fragmen shader.

## Runtime Inti (Lapisan Akar)

- `_.js`: mengekspor `mount(host, init)` (mengelola adapter, perangkat, perangkat hilang, keepalive asinkron, safety net `onLeave`, dan unmount idempoten) dan `observe(host, onState)` (mendengarkan secara terpadu visibilitas viewport, halaman tersembunyi, skala, dan pengurangan efek dinamis)
- `scope.js`: mengekspor pabrik scope sumber daya LIFO, mengembalikan `[own, slot, dispose, guard]`, menangani secara terpadu rollback kegagalan inisialisasi asinkron, pelepasan penggantian slot sumber daya tunggal yang dapat diubah, dan penghancuran sumber daya baru segera setelah unmount
- `loop.js`: mengekspor loop penggerak dan konstanta `READY`, `SKIP`, `STOP`, `NEXT`, mengelola secara terpadu `requestAnimationFrame`, wake-up timer tidur, jeda efek dinamis yang dikurangi (dapat dimatikan secara eksplisit melalui `pause_reduced`), dan pergantian status siap
- `point.js`: mengekspor `pointHost`, `pointDoc`, `ndcOf`, dan `pointNdc`; berdasarkan `dom/point.js` untuk memanfaatkan ulang global pointer events, setiap frame digabungkan menjadi satu baca layout, dan menangani secara terpadu reset hilangnya fokus, keluar, dan perubahan viewport
- `gpu.js`: mengekspor `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (jika mengeskan jumlah byte, hanya melakukan alokasi; jika mengeskan data, sekaligus mengunggah), `frameMake` (membagikan uniform binding 0 dan satu kali submit), `attachMake`, `textureMake` (menghancurkan texture secara otomatis saat unggah gagal), `canvasRelease` (mengembalikan canvas 2D sementara ke nol untuk mendorong WebKit melakukan reclamation tepat waktu), `pixelScale`, `dirtySync`, `canvasSize`, dan `contextInit`
- `pipeline.js`: mengekspor `ADDITIVE`, `solidPipeline` (pipeline kedalaman multisampling), `flatPipeline` (pipeline datar single-sampling tanpa buffer), dan `quadPipeline` (pipeline triangle strip partikel/fullscreen single-sampling; setuskan false untuk menonaktifkan blending pada output tidak transparan)
- `solid.js`: mengenkapsulasi channel rendering multisample dari grid single-index (digabung menjadi satu `GPUBuffer`) dan satu uniform block, dengan jaminan rollback inisialisasi dan pembebasan idempoten melalui `scope.js`, mengembalikan `[draw, stop, drop]`
- `target.js`: canvas 2D murni menggunakan `flatTarget`, tidak mengalokasi attachment kedalaman. Canvas 3D mengelola attachment warna dan kedalaman yang dapat digunakan ulang; saat single-sampling, tulis langsung ke canvas dan hanya alokasikan attachment kedalaman; saat memasuki tahap datar atau ukuran berubah, lepaskan dan bangun ulang secara otomatis; saat alokasi gagal, lakukan rollback attachment yang sudah dibangun secara otomatis
- Listener komposit untuk offscreen node dan pelepasan halaman `onDetach`, `onLeave` lihat `detach.js` di [dom](../../../dom/i18n/zh/README.md)

## Geometri dan Path (`geo/`)

- `geo/strip.js`: merangkai strip segitiga melalui segitiga degenerasi, menghindari masalah Safari yang mengreset indeks dan membuang seluruh draw call saat menemui `0xffff`
- `geo/svgPath.js`: mengekspor `strokePath`, `tracePath`, `contourSpans`, dan `extrudeRibs` untuk digunakan ulang oleh lapisan overlay wireframe 3D guna stroke kontur dan garis ekstrusi
- `geo/pen.js`: mengekspor proyeksi path urutan pena heksadesimal 16×16 dan perhitungan interval tumpang tindih goresan adjasen `writingSpan(from, to)`

## Drafting dan Fragment Shader (`draft/`)

- `draft/_.js`: Mengekspor secara terpadu durasi draft bersama `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, kurva ekstrusi bersama (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), riak permukaan cairan (`MENISCUS`), garis miring sub-piksel (`HATCH`), pewarnaan lapisan tipis (`SPACER`), garis kontur (`PEN`), segmen analisis (`SEGMENT`), sumbu koordinat silang (`AXES`), grid teknik (`GRID`), pengisian permukaan cairan (`LIQUID_FILL`), bayangan kontak (`CONTACT_SHADOW`), dan peredaan tepi sambungan (`SEAM_FADE`)
- `draft/stack.js`: mengekspor fungsi tumpukan tekanan komputasi murni `stackPress`, menghitung jarak bersih dan dampak kontak teredam `[lower, upper, cap, impact]` dari atas ke bawah, untuk digunakan ulang oleh logo 3D dan teks 3D
- `draft/letter.js`: mengeser parameter untuk logo huruf dan teks 3D (`YAW` hingga `PALETTE`), `paramsMake()`, `wordTheme()`, dan `themeApply()`, serta konstanta gelombang, fokus, dan offset fase
- `draft/enamel.js`: mengekspor fragment WGSL bersama untuk pewarnaan permukaan huruf, garis penampang, dan elevasi, untuk digunakan ulang oleh [Logo Huruf 3D](../../../Word3d/i18n/zh/README.md) dan [Teks 3D](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: mengekspor fragment shader bersama `ROTATE` dan `BAND`
- Progres animasi, konstan busur, dan fungsi pengikut, lihat [ease](../../../ease/i18n/zh/README.md); diimpor sesuai kebutuhan dari `../ease/_.js`
