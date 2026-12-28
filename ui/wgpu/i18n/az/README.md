# Yüngül WebGPU runtime primitivləri

WebC 3D aktivləri üçün yüngül WebGPU icra zamanı primitivləri. Saf JS modulları, üslub və demo içərisiz, fayla görə birbaşa import və silkinmə optimallaşdırması dəstəklənir. Qovluq funksiyalara görə üç qata bölünür: kök qatında əsas icra zamanı, `geo/` geometriya və yol, `draft/` qrafik, rəng paleti və shader fragmentləri.

## Əsas icra zamanı (kök qat)

- `_.js`: `mount(host, init)` (adapter, cihaz, cihazın itirilməsi, asinxron yaşatma, `onLeave` təhlükəsizlik şəbəkəsi və idempotent yoxlanmanı idarə edir) və `observe(host, onState)` (viewport görünür, səhifənin gizlədilməsi, miqyas və dinamik effektlərin zəiflədilməsi üçün birləşmiş dinləyici) ixrac edir
- `scope.js`: LIFO resurs əhatə dairəsi fabriki ixrac edir, `[own, slot, dispose, guard]` qaytarır; asinxron başlanğıc uğursuzluğunda geri çəkilmə, dəyişənin tək resurs yeri əvəzləməsində azad edilmə və yoxlanmadan sonra yeni resursların dərhal imhasını birləşmiş şəkildə işləyir
- `loop.js`: Sürücülük dövrü və `READY`, `SKIP`, `STOP`, `NEXT` sabitlərini ixrac edir; `requestAnimationFrame`, yuxu timerinin oyandırılması, dinamik effektlərin zəiflədilməsində fasilə (`pause_reduced` ilə açıq bağlana bilər) və hazır vəziyyət keçidini birləşmiş şəkildə idarə edir
- `point.js`: `pointHost`, `pointDoc`, `ndcOf` və `pointNdc` ixrac edir; `dom/point.js` əsasında global imleç hadisələrini yenidən istifadə edir, hər kadrda təklifat oxunuşunu bir dəfəyə birləşdirir və fokusun itirilməsi, ayrılma və viewport dəyişməsi sıfırlamasını birləşmiş şəkildə işləyir
- `gpu.js`: `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (bayt sayı ötürüldükdə yalnız ayrılır, məlumat ötürüldükdə eyni anda yüklənir), `frameMake` (0 nömrəli uniform-un ortaq bağlanması və tək göndəriş), `attachMake`, `textureMake` (yükləmə uğursuz olarsa tekstura avtomatik məhv edilir), `canvasRelease` (WebKit-in vaxtında yaddaşı geri qaytarması üçün müvəqqəti 2D kətan sıfıra qoyulur), `pixelScale`, `dirtySync`, `canvasSize` və `contextInit` ixrac olunur
- `pipeline.js`: `ADDITIVE`, `solidPipeline` (çoxnümunəli dərinlik boru xətti), `flatPipeline` (buffersiz tək nümunəli müstəvi boru xətti) və `quadPipeline` (tək nümunəli hissəcik/tam ekran üçbucaq zolağı boru xətti; qeyri-şəffaf çıxış üçün qarışdırmanı söndürmək məqsədilə `false` ötürülür) ixrac olunur
- `solid.js`: Tək indeksli qərgəni (tək `GPUBuffer` ərin) və tək uniform blokunun çoxnümunəli renderkanalını qablaşdırır; daxildə `scope.js` vasitəsilə başlanğıc geri çəkilməsini və idempotent azad edilməsini təmin edir, `[draw, stop, drop]` qaytarır
- `target.js`: sırf 2D kətan üçün `flatTarget` istifadə olunur, dərinlik əlavəsi ayrılmır. 3D kətan təkrar istifadə oluna bilən rəng və dərinlik əlavələrini idarə edir; tək nümunəli rejimdə birbaşa kətana yazılır, yalnız dərinlik əlavəsi ayrılır; müstəvi mərhələyə keçildikdə və ya ölçü dəyişdikdə avtomatik sərbəst buraxılıb yenidən qurulur; ayırma uğursuz olarsa əvvəlcədən qurulmuş əlavələr avtomatik geri qaytarılır
- Nodeun ekrandan kənara çıxması və səhifənin yoxlanılması birləşmiş dinləyici `onDetach`, `onLeave` haqqında [dom](../../../dom/i18n/zh/README.md)-in `detach.js`-inə baxın

## Geometriya və yol (`geo/`)

- `geo/strip.js`: Degenerasiya üçbucaqlarının birləşdirilməsi ilə üçbucaq zolağı qurur; Safari-nin `0xffff` indeksin yenidən başladılması zamanı bütün çəkilişi atma məsələsindən qaçır
- `geo/svgPath.js`: `strokePath`, `tracePath`, `contourSpans` və `extrudeRibs` ixrac edir; üçölçülü toxum üst qatının kontur xətləmə və ekstrüziya birləşmələrini yenidən istifadə etməsi üçün
- `geo/pen.js`: 16×16 onaltılıq qələm ardıcıllığı yol proyeksiyasını və qonşu xətlərin örtüşmə aralıq hesablamasını `writingSpan(from, to)` ixrac edir

## Qrafik və shader fragmentləri (`draft/`)

- `draft/_.js`: Paylaşılan qrafik vaxtı `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, paylaşılan ekstrüziya əyriləri (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), maye səthi dalğalanması (`MENISCUS`), alt-piksəl xətləri (`HATCH`), nazik ara qat rənglənməsi (`SPACER`), kontur (`PEN`), təhlil seqmentləri (`SEGMENT`), xaçvari koordinat oxları (`AXES`), mühəndislik şəbəkəsi (`GRID`), maye səthi doldurulması (`LIQUID_FILL`), təmas kölgəsi (`CONTACT_SHADOW`) və uyğun dar kənar söndürməsi (`SEAM_FADE`) vahid şəkildə ixrac edir
- `draft/stack.js`: Saf hesablamalı üst-üstə basma funksiyası `stackPress` ixrac edir; yuxarıdan aşağı ardıcıllıqla `[lower, upper, cap, impact]` səthi məsafə və sönümlü təmas udma hesablamasını edərək, üçölçülü nişan və mətn basması üçün yenidən istifadəyə təqdim edir
- `draft/letter.js`: Nişan və üçölçülü mətnin parametir ofisələrini (`YAW`-dan `PALETTE`-yə), `paramsMake()`, `wordTheme()` və `themeApply()`-ni, eləcə də dalğa, fokus və fasilə sabitlərini birləşmiş şəkildə ixrac edir
- `draft/enamel.js`: Ortak səthi rəngləmə, kəsik xətlər və qaldırma WGSL fragmentlərini [Üçölçülü nişan](../../../Word3d/i18n/zh/README.md) və [Üçölçülü mətn](../../../Text3d/i18n/zh/README.md) üçün yenidən istifadəyə təqdim edir
- `draft/wgsl.js`: Ortak shader fragmentləri `ROTATE` və `BAND` ixrac edir
- Animasiya irəliləyişi, radian sabitləri və izləmə funksiyaları [ease](../../../ease/i18n/zh/README.md) sənədində göstərilib; tələb olunduqda `../ease/_.js`-dən idxal edin
