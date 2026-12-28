# Hafif WebGPU Çalışma Zamanı Primtiifleri

WebC 3D varlıkları için hafif WebGPU çalışma zamanı birincil işlemleri. Saf JS modülü; stil ve demo içermez, dosya bazlı doğrudan içe aktarma ve tree-shake optimizasyonunu destekler. Dizin, sorumluluklara göre üç katmana ayrılır: kök katman çekirdek çalışma zamanı, `geo/` geometri ve yol, `draft/` teknik çizim, palet ve dölgeleyici parçaları.

## Çekirdek Çalışma Zamanı (Kök Katman)

- `_.js`: `mount(host, init)` (adaptör, aygıt, aygıt kaybı, eşzamanlı canlı tutma, `onLeave` güvenlik ağı ve idempotent kaldırma yönetir) ve `observe(host, onState)` (görünüm alanı görünürlüğünü, sayfa gizlenmesini, ölçeklemeyi ve azaltılmış hareket efektlerini birleşik olarak izler) dışa aktarır
- `scope.js`: LIFO kaynak kapsamı fabrikası dışa aktarır, `[own, slot, dispose, guard]` döndürür; eşzamanlı başlatma başarısızlığında geri alma, değiştirilebilir tek kaynak yuvasında değiştirme-bırakma ve kaldırma sonrası yeni kaynakların anında imhasını birleşik olarak ele alır
- `loop.js`: Sürücü döngü ile `READY`, `SKIP`, `STOP`, `NEXT` sabitlerini dışa aktarır; `requestAnimationFrame`, uyku zamanlayıcısı uyandırma, azaltılmış hareket duraklatma (`pause_reduced` ile açıkça kapatılabilir) ve hazır durum geçişlerini birleşik olarak yönetir
- `point.js`: `pointHost`, `pointDoc`, `ndcOf` ve `pointNdc` dışa aktarır; `dom/point.js` üzerinden küresel işaretçi olaylarını yeniden kullanır, her karede tek yerleşim okumasına birleştirir ve odak kaybını, ayrılma ile görünüm alanı değişimi sıfırlamasını birleşik olarak ele alır
- `gpu.js`: `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (bayt sayısı iletildiğinde yalnızca bellek ayırır; veri iletildiğinde aynı anda yükler), `frameMake` (0'a bağlı uniform'ları paylaşır ve tek seferde gönderir), `attachMake`, `textureMake` (yüklemeyi başaramazsa dokuyu otomatik olarak yok eder), `canvasRelease` (WebKit'in geçici iki boyutlu tuvali zamanında serbest bırakmasını sağlamak için sıfırlar), `pixelScale`, `dirtySync`, `canvasSize` ve `contextInit` dışa aktarır
- `pipeline.js`: `ADDITIVE`, `solidPipeline` (çoklu örnekleme derinlik hattı), `flatPipeline` (tamponsuz tek örnekleme düzlem hattı) ve `quadPipeline` (tek örnekleme parçacık/tam ekran üçgen şeridi hattı; opak çıktı için karışımı kapatmak üzere false iletin) dışa aktarır
- `solid.js`: Tek endeksli ızgara (tek `GPUBuffer` olarak birleştirilmiş) ve tek uniform bloğu için çoğul örnekleme dölgeleyici kanalını kapsüler; iç yapı `scope.js` ile başlatma geri almasını ve idempotent bırakmayı garanti eder, `[draw, stop, drop]` döndürür
- `target.js`: Saf iki boyutlu tuval için `flatTarget` kullanılır ve derinlik eki ayırmaz. Üç boyutlu tuval yeniden kullanılabilir renk ve derinlik eklerini yönetir; tek örneklemede doğrudan tuvale yazar ve yalnızca derinlik eki ayırır. Düzlem aşamasına geçildiğinde veya boyut değiştiğinde otomatik olarak serbest bırakıp yeniden oluşturur; ayırma başarısız olursa oluşturulan ekleri otomatik olarak geri alır.
- Düğüm ekran dışı ve sayfa kaldırma birleşik dinleyici `onDetach`, `onLeave` bkz. [dom](../../../dom/i18n/zh/README.md) içindeki `detach.js`

## Geometri ve Yol (`geo/`)

- `geo/strip.js`: Dejenerasyon üçgenleri ile üçgen şeritlerini birleştirerek, Safari'nin `0xffff` endeksinde baştan başlatırken tüm çizimi atma sorununu aşar
- `geo/svgPath.js`: `strokePath`, `tracePath`, `contourSpans` ve `extrudeRibs` dışa aktarır; 3B çerçeve katmanı için kontur çizimi ve dışa çıkarma bağlantılarını yeniden kullanım sağlar
- `geo/pen.js`: 16×16 onaltılı yazış sırası yol projeksiyonu ile komşu çizgi örtüşme aralığı hesabı `writingSpan(from, to)` dışa aktarır

## Teknik Çizim ve Dölgeleyici Parçaları (`draft/`)

- `draft/_.js`: Paylaşılan çizim süresi `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, paylaşılan ekstrüzyon eğrileri (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), sıvı yüzey dalgaları (`MENISCUS`), alt piksel eğik çizgiler (`HATCH`), ince ara katman gölgelendirmesi (`SPACER`), kontur (`PEN`), analiz segmentleri (`SEGMENT`), çapraz koordinat eksenleri (`AXES`), mühendislik ızgarası (`GRID`), sıvı dolgusu (`LIQUID_FILL`), temas gölgesi (`CONTACT_SHADOW`) ve dar kenar geçişi (`SEAM_FADE`) değerlerini birleşik olarak dışa aktarır
- `draft/stack.js`: Saf hesaplama üst üste bastırma fonksiyonu `stackPress` dışa aktarır; yukarıdan aşağı sırayla `[lower, upper, cap, impact]` net boşluk ve sönümlü temas darbesini hesaplar, 3B amblem ve yazı bastırma için yeniden kullanım sağlar
- `draft/letter.js`: Ortak amblem ve hacimli yazı parametre kaymalarını (`YAW` ila `PALETTE`), `paramsMake()`, `wordTheme()` ve `themeApply()` ile dalga, odaklama ve eşzamanlama sabitlerini birleşik olarak dışa aktarır
- `draft/enamel.js`: Ortak amblem dölgelemesi, kesit çizgisi ve yükseltme WGSL parçalarını dışa aktarır; [Hacimli Amblem](../../../Word3d/i18n/zh/README.md) ve [Hacimli Yazı](../../../Text3d/i18n/zh/README.md) için yeniden kullanım sağlar
- `draft/wgsl.js`: Ortak dölgeleyici parçaları `ROTATE` ve `BAND` dışa aktarır
- Animasyon ilerlemesi, radyan sabitleri ve takip fonksiyonu için [ease](../../../ease/i18n/zh/README.md) sayfasına bakınız; `../ease/_.js`'den ihtiyaç duyuldukça içe aktarılır
