# Yüngül WebGPU runtime primitivləri

WebC 3D aktivləri üçün yüngül WebGPU icra zamanı primitivləri. Saf JS modulları, üslub və demo içərisiz, fayla görə birbaşa import və silkinmə optimallaşdırması dəstəklənir. Qovluq funksiyalara görə üç qata bölünür: kök qatında əsas icra zamanı, `geo/` geometriya və yol, `draft/` qrafik, rəng paleti və shader fragmentləri.

## Əsas icra zamanı (kök qat)

- `_.js`: `mount(host, init)` (adapter, cihaz, cihazın itirilməsi, asinxron yaşatma, `onLeave` təhlükəsizlik şəbəkəsi və idempotent yoxlanmanı idarə edir) və `observe(host, onState)` (viewport görünür, səhifənin gizlədilməsi, miqyas və dinamik effektlərin zəiflədilməsi üçün birləşmiş dinləyici) ixrac edir
- `scope.js`: LIFO resurs əhatə dairəsi fabriki ixrac edir, `[own, slot, dispose, guard]` qaytarır; asinxron başlanğıc uğursuzluğunda geri çəkilmə, dəyişənin tək resurs yeri əvəzləməsində azad edilmə və yoxlanmadan sonra yeni resursların dərhal imhasını birləşmiş şəkildə işləyir
- `loop.js`: Sürücülük dövrü və `READY`, `SKIP`, `STOP`, `NEXT` sabitlərini ixrac edir; `requestAnimationFrame`, yuxu timerinin oyandırılması, dinamik effektlərin zəiflədilməsində fasilə (`pause_reduced` ilə açıq bağlana bilər) və hazır vəziyyət keçidini birləşmiş şəkildə idarə edir
- `point.js`: `pointHost`, `pointDoc`, `ndcOf` və `pointNdc` ixrac edir; `dom/point.js` əsasında global imleç hadisələrini yenidən istifadə edir, hər kadrda təklifat oxunuşunu bir dəfəyə birləşdirir və fokusun itirilməsi, ayrılma və viewport dəyişməsi sıfırlamasını birləşmiş şəkildə işləyir
- `gpu.js`: `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`, `attachMake`, `textureMake` (göndərmə uğursuz olduqda texturanın avtomatik imhası), `canvasRelease` (vaxtı-geçmiş ikiölçüləli kənanı sıfırlamaqla WebKit-in vaxtında yaddaşın azad edilməsinə kömək etmək), `pixelScale`, `dirtySync`, `canvasSize` və `contextInit` ixrac edir
- `pipeline.js`: `ADDITIVE`, `solidPipeline` (çoxnümünəli dərinlik konveyeri), `flatPipeline` (bufferiz tək nümunə düz konveyeri) və `quadPipeline` (tək nümunə zərrəcik/bütün ekran üçbucaq zolağı konveyeri) ixrac edir
- `solid.js`: Tək indeksli qərgəni (tək `GPUBuffer` ərin) və tək uniform blokunun çoxnümunəli renderkanalını qablaşdırır; daxildə `scope.js` vasitəsilə başlanğıc geri çəkilməsini və idempotent azad edilməsini təmin edir, `[draw, stop, drop]` qaytarır
- `target.js`: Yenidən istifadə oluna bilən çoxnümunəli rəng/dərinlik əlavələrini idarə edir; düz mərhələyə keçid və ya ölçü dəyişikliyi olduqda avtomatik azad edərək yenidən qurur, təyinat uğursuz olduqda qurulmuş əlavələri avtomatik geri çəkir
- Nodeun ekrandan kənara çıxması və səhifənin yoxlanılması birləşmiş dinləyici `onDetach`, `onLeave` haqqında [dom](../../../dom/i18n/zh/README.md)-in `detach.js`-inə baxın

## Geometriya və yol (`geo/`)

- `geo/strip.js`: Degenerasiya üçbucaqlarının birləşdirilməsi ilə üçbucaq zolağı qurur; Safari-nin `0xffff` indeksin yenidən başladılması zamanı bütün çəkilişi atma məsələsindən qaçır
- `geo/svgPath.js`: `strokePath`, `tracePath`, `contourSpans` və `extrudeRibs` ixrac edir; üçölçülü toxum üst qatının kontur xətləmə və ekstrüziya birləşmələrini yenidən istifadə etməsi üçün
- `geo/pen.js`: 16×16 onaltılıq qələm ardıcıllığı yol proyeksiyasını və qonşu xətlərin örtüşmə aralıq hesablamasını `writingSpan(from, to)` ixrac edir

## Qrafik və shader fragmentləri (`draft/`)

- `draft/_.js`: Ortak qrafik müddətini `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `TILT_BASE`, `TILT_SPAN`, `TILT_SETTLE`, `TILT_BACK`, `OBLIQUE_ANGLE`, `obliqueOffset`, `draftTrack`; ortaq ekstrüziya əyrisi (`EXTRUDE_START`, `EXTRUDE_END`, `extrusion`, `EXTRUSION`), maye səthi dalğası (`MENISCUS`), piksel altı diagonal xətlər (`HATCH`), incə qat rəngləməsi (`SPACER`), xətləmə (`PEN`), analiz segmentləri (`SEGMENT`), artım koordinat oxları (`AXES`), mühəndislik şəbəkəsi (`GRID`), maye doldurma (`LIQUID_FILL`), təmas kölgəsi (`CONTACT_SHADOW`) və sıx kənar keçidi (`SEAM_FADE`) birləşmiş şəkildə ixrac edir
- `draft/stack.js`: Saf hesablamalı üst-üstə basma funksiyası `stackPress` ixrac edir; yuxarıdan aşağı ardıcıllıqla `[lower, upper, cap, impact]` səthi məsafə və sönümlü təmas udma hesablamasını edərək, üçölçülü nişan və mətn basması üçün yenidən istifadəyə təqdim edir
- `draft/letter.js`: Nişan və üçölçülü mətnin parametir ofisələrini (`YAW`-dan `PALETTE`-yə), `paramsMake()`, `wordTheme()` və `themeApply()`-ni, eləcə də dalğa, fokus və fasilə sabitlərini birləşmiş şəkildə ixrac edir
- `draft/enamel.js`: Ortak səthi rəngləmə, kəsik xətlər və qaldırma WGSL fragmentlərini [Üçölçülü nişan](../../../Word3d/i18n/zh/README.md) və [Üçölçülü mətn](../../../Text3d/i18n/zh/README.md) üçün yenidən istifadəyə təqdim edir
- `draft/wgsl.js`: Ortak shader fragmentləri `ROTATE` və `BAND` ixrac edir
- Animasiya irəliləyişi, radian sabitləri və izləmə funksiyaları [ease](../../../ease/i18n/zh/README.md) sənədində göstərilib; tələb olunduqda `../ease/_.js`-dən idxal edin
