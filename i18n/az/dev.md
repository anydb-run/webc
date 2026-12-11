# Komponent inkişat axını

Dörtqatlı təkraristifadə komponent arxitekturası və inkişat dövrü.

## 1. Təbəkləmə və ümumi kodun təkraristifadəsi

- Platforma primitiv təbəqəsi [pkg/](../../pkg/): DOM primitivləri, reaktivlik, kompilier və quraşdırma alətləri saxlanılır, vizual tema və ya biznes məntiqi yazılmır
- Saf JS alət təbəqəsi (`ui/<name>/`, kiçik kamel adlandırma, məsələn [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): komponentarası təkraristifadə olunan saf JS davranış və alət məntiqi saxlanılır; `_.styl` və `demo/` yoxdur, birinci sinif modul kimi `webc add`, CDN tək fayl importu və göstəriş saytının «Saf JS alətlər» kateqoriyasında göstərişinə iştirak edə bilər
- Əsas stil komponentləri qatı (`style` sinfi, PascalCase adlandırması): məsələn, [Lg](../../ui/Lg/) (dizayn jetonları və şüşə materialı), [Bg](../../ui/Bg/) (qüsursuz kətan fonu), [Btn](../../ui/Btn/) (vahid düymə sistemi), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js`-də heç bir JS ixracı yoxdur, yalnız öz `_.styl` faylı və əsas stil komponentlərinin yan təsirlərini idxal edir
- İnteraktiv və məzmun komponenti təbəqəsi (`ui` növü, böyük kamel adlandırma): əsas stil komponentlərini və saf JS alət modullarını təkraristifadə edir, saf funksiya quraşdırma interfeysini eksport edir və qurudma müqaviləsini və ya idarəetmə toplusunu qaytarır (bir neçə müqavilə tuple-də olduqda `unmount` sona qoyulur, 4 və daha çox öğə olduqda adlandırılmış obyekt qaytarılır)
- Göstəriş saytının quraşdırma təbəqəsi [site/](../../site/): səhifə konfiqurasiyası [site.nt](../../site/site.nt), Pug quruluşu və giriş skripti saxlanılır, ümumi interaktivlik, primitivlər və tipografiya tamamilə `ui/` və ya `pkg/`-ə köçürülür
- Ortaq demo tipografiyası [ui/_demo/](../../ui/_demo/): `_` prefixli qovluq yalnız komponent `demo/` üçün ümumi düzülüş stili təkraristifadəsinə xidmət edir (məsələn `.DemoRow`, `.DemoCol`, `.DemoMsg`), kompilasiya və paylama prosesində altırqi prefixli qovluqlar avtomatik nəzərə alınmır

## 2. Skeleton və qovluq planlaşdırması

- Yeni yaratmazdan əvvəl [ui/](../../ui/) mövcud komponentlərini və [Komponent indeksini](./README.md#内置组件) yoxlayın, təkraristifadə oluna bilən əsas bacarıqları əvvəlcə təkraristifadə və ya genişləndirməyə üstünlük verin.
- Buyruq icra edin, qovluq skeletini yaradın; komponent adı böyük kamel (PascalCase) istifadə olunur:

```sh
bun new Alert
```

- Qovluq strukturu müqavilələri:
  - `ui/<Comp>/_.js`: komponentin əsas girişi
  - `ui/<Comp>/_.styl`: komponentin stili
  - `ui/<Comp>/demo/`: müstəqil önizləmə girişi və `demo/i18n/zh/_.nt` demo terminləri (`dl`/`pub` və `add` avtomatik nəzərə alınmır)
  - `ui/<Comp>/i18n/zh/_.nt`: komponentin çin dilində terminləri (yalnız komponentin özündə istifadə olunan mətnlər qoyulur)
  - `ui/<Comp>/i18n/zh/README.md`: komponentin çin dilində izah sənədi
  - `ui/<Comp>/svg/`: komponentin öz istifadəsi üçün SVG ikonları (lazım olduqda yaradılır)

## 3. Komponent məntiqinin yazılması (`ui/<Comp>/_.js`)

- İnkişatdan əvvəl [JS kod standartlarını](../../skill/js.md) oxuyun (saf funksiya, `class` yoxdur, ox funksiyası, `const` elanlarının birləşdirilməsi, siyahı dəyişənləri `_li` ilə bitir, ingilis dilində şərh).
- Düyünlər, sorğular və təmizləmə üçün bütün primitivlər [dom](../../ui/dom/) (`../dom/_.js`) modulundan idxal edilir:
  - Konteynerlər və etiketlər: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Əməliyyatlar və sorğular: `$txt`, `$cls`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Olaylar və qurudma: `$on`, `$esc`, `$root`, `$un` (bir neçə qurudma funksiyasını birləşdirir və idempotent təmizləməni təmin edir)
- `document.createElement` birbaşa çağırmaq qadağandır; dinamik siyahı alt düyünlərini təmizləmə və ya əvəzləmə zamanı `$rm` və ya `$clear` istifadə edin, `.textContent = ''`-ə etibar etməyin, brauzer və headless test mühitində davranışın eyni olmasını təmin edin.
- Məlumat interfeysi backenddən ayrılır, məlumat əldəetmə və vəziyyət callbackləri parametrlə ötürülür; xarici siyahı və ya etiketləri qəbuledən komponentlər `(lang) => ...` loydera dəstəkləməlidir və ya `setList`/`setLabels`/`setTitle` kimi yerində yeniləmə müqavilələri təqdim etməlidir, dil dəyişmə zamanı yenidən yükləmə olmadan sinkron dəyişiklik edilmir və istifadəçi interaktiv vəziyyəti qorunur (ətraflı məlumat üçün [Çoxdilli və sənədləşdirmə standartları](./i18n.md) baxın).
- Komponentarası asılılıqlar birbaşa nisbi yol ilə import edilir (məsələn `import '../Btn/_.js'` və ya `import scrollHide from '../scrollHide/_.js'`), [dl.js](../../pkg/cli/src/cmd/dl.js) və `webc add` tranzitiv asılılıqları avtomatik həll edir.

## 4. Stil və ikonların yazılması (`ui/<Comp>/_.styl`)

- [Stil və seamsiz dizayn standartlarına](./styl.md) riayət edin, `Lg` dəyişən tokenlərini və `Btn`/`Badge` sinif adlarını üstünlüklə təkraristifadə edin, komponentarası `@import` qadağandır.

## 5. Müstəqil demo və sənədləşdirmənin yazılması

- Demo standartları [Demo və debug qılavuzuna](./demo.md), termin və README standartları [Çoxdilli və sənədləşdirmə standartlarına](./i18n.md) baxın.

## 6. Test və vizual qəbul

1. [ui.components.test.js](../../test/ui.components.test.js) yeni komponent vahid testlərini tamamlayın; `ui/` qovluğunun əlavə və ya silinməsi və ya komponentarası asılılıq dəyişiklikləri olduqda [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) və [cli.test.js](../../test/cli.test.js) sinkron yenilənin.
2. `bun test` əmrini işə salaraq komponentin davranışını, iki mərhələli quruluşu (`dl` -> `pub`), `add` asılılıqlarının quraşdırılmasını və nümayiş saytının qurulmasını yoxlayın.
3. `bun dev <Comp>` və `bun dev` əmrlərini icra edin, brauzerdə `http://127.0.0.1:3000` ünvanını açaraq masaüstü (`1280x800`) və mobil (`390x844`) versiyaları yoxlayın.

## 7. Yoxlama və çoxdilli tərcümə

- [JS kod standartı](../../skill/js.md) və [Dizayn və qüsursuz işləmə standartları](./styl.md) ilə müqayisə edərək təkrarlanan kodu və sinif adlarındakı ziddiyyətləri yoxlayın.
- Çin dilindəki sənəd və terminlərin son versiyası təsdiqləndikdən sonra `bun run tran` əmrini işə salaraq digər dillərdəki versiyaları sinxron yaradın.
