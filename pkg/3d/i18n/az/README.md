# @webc.site/3d

WebC 3D aktivləri üçün WGSL sıxışdırıcısı, Rspack yükləyicisi və WebGPU yoxlama etalonu komut sətiri aləti. Sıfır iş zamanı asılılığı, brauzerdə dekodlaşdırma tələb olunmur.

Komponentə baxış və saytın qurulması üçün eyni şadurların sıxılma məntiqindən istifadə olunur. Baxış girişi yaddaşda yaradılır və müvəqqəti skript yazılmır. Skript sıxıcını `import pack from '@webc.site/3d'` standart ixracı vasitəsilə istifadə edir.

## Quraşdırma və avtomatik sıxışdırma

İxtiyari inkişaf asılılığı kimi quraşdırılır:

```sh
bun i -D @webc.site/3d
```

Proyektdə `@webc.site/3d` quraşdıqdan sonra, `@webc.site/rsbuild` istehsal qurulumunda bütün `*.wgsl.js` fayllarını sıxışdırmaq üçün avtomatik olaraq `@webc.site/3d/loader.js` istifadə edir; bu paketi quraşdırılmamış saytlar tamamilə təsirsiz qalır.

## Komut sətiri

- `webc-3d mesh <resurs qovluğu...>`: yaradılmış indeksləri, segment sərhədlərini və Safari uyğunluğunu yoxlayır, brauzer açmağa ehtiyac yoxdur
- `webc-3d pack <shader.wgsl.js> [-o <out>]` : şeyeri sıxışdırır və raw / gzip / Brotli həcmi ilə sıxışdırma nisbətini çıxarır
- `webc-3d check <shader.wgsl.js...>`：brauzer seçmək üçün `--browser chrome|webkit|safari|both|all` istifadə olunur (defolt `chrome`, `both` — headsiz `chrome` və oflayn `webkit`), həm genişləndirilmiş, həm də sıxılmış vəziyyətdə eyni anda kompilyasiya aparılır, xəta və ya xəbərdarlıq mövcud olduqda sıfırdan fərqli vəziyyətdə çıxılır
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`：aktivlar qovluğundakı `bench.js` faylını oxuyur, şayder həcmi, təşəbbüs, CPU və WebGPU müddətini ölçür
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`：`bench.js`-ə əsasən hər mərhələnin ekran görüntüsünü ixrac edir, `--diff` göstərildikdə piksel xəta statistikasını çıxırır
- `webc-3d preview <assetDir> [-p 3200]` : işıq və qaranlıq fonu keçidi və çərçivə dərəcəsi göstərişi ilə canlı önizləmə xidmətini başlatır
- `webc-3d audit <target>`：quruluş qovluğunu və ya ünvannı yoxlayır; defolt olaraq headsiz `chrome` istifadə olunur, `--browser webkit` ilə macOS oflayn WebKit, `--browser both` ilə headsiz ikimühütlü mühit işlədilə bilər; `--paths` ilə səhifələr, `--viewports` ilə görünüş sahələri, `--wait` ilə hazırlıqdan sonra gözləmə millisaniyələri göstərilir; 3D başlıqlı əsas səhifə kontur bitdikdən sonra qəlib kontrastını yoxlayır (ünvan rejimi yüklənmənin ilkin mərhələsindəki xətaları tuta bilmir)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` komponenti birbaşa qəbul edin, sayt qurulumunu və səhifə auditoriyasını atlayın. Animasiyaya ayrıca baxmaq üçün `webc-3d preview ui/Captcha3d` əmrini işlədin, yenidən oxutmaq üçün ekrana klikləyin. Komponentin `bench.js` faylı `cssHeight` vasitəsilə hündürlüyü təyin edə bilər, `fixture()` vasitəsilə Bun-də nümunə baytları yarada bilər, brauzerdəki `poseMake(data)` isə həmin nümunəni qəbul edir.
- `webc-3d verify <quruluş qovluğu> <aktivlar qovluğu...> -o <çıxış qovluğu>`：təhvil əvvəl tor, şayder, referans testi, açar kadr və həqiqi səhifələri yoxlayır, eyni dövr ərzində tək bir headsiz brauzer və ya Safari avtomatlaşdırma pəncərəsi yenidən istifadə olunur və bitmə, xəta və ya kəsilmə siqnalı alındıqda buraxılır; defolt olaraq headsiz ikimühütlü mühit `both` (`chrome` + oflayn `webkit`) istifadə olunur, yalnız açıq şəkildə `--browser safari` və ya `all` göstərildikdə həqiqi Safari pəncərəsi açılır, `WEBC_SAFARI_DRIVER=mcp` ilə sistemin MCP sürücüsü çağırılır, `WEBC_SAFARI_DRIVER=tp` ilə texniki öncü versiya ayrıca yoxlanılır, uğursuz olduqda sıfırdan fərqli vəziyyət qaytarılır
- Oflayn `webkit` sürücüsünün mənbə kodları `native/webkit/` yerləşdirilir, ilk icrat zamanı avtomatik olaraq `zig cc` (`/usr/bin/clang`-a qayıtma) ilə kompilyasiya olunur və `.cache/webkit-runner`-də keşlənir
- Safari avtomatlaşdırması icazə verilmədikdə, alət yalnız qarşılıqlı tələb etməyən icazəni tələb edir; icazə çatışmazlığı və ya şifrə daxil etmə tələbi olduqda birbaşa xəta göstərir

## Şeyer məhdudiyyətləri

- Yalnız ingilis dilində identifikatorlar, onluq üzən nöqtə sabitləri və sətir şərhləri istifadə olunur; blok şərhləri sıxışdırmanın uğursuzluğuna səbəb olur
- Daxil adlarını (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), xüsusiyyət adlarını və vektor komponentlərini saxlayın
- Sıxışdırma qaydalarını dəyişdikdən sonra, tərtib və ekran ekvivalentliyini yoxlamaq üçün `webc-3d check` və `webc-3d shot --diff` istifadə edin
