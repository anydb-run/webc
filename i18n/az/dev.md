# Komponent inkişat axını

Dörtqatlı təkraristifadə komponent arxitekturası və inkişat dövrü.

## 1. Təbəkləmə və ümumi kodun təkraristifadəsi

- Platform primitivləri təbəqəsi [pkg/](../../pkg/)：kompilyator, işləmə zamanı primitivləri və qurma alətlərini saxlayır; vizual tema və biznes məntiqi yazılmır
- Saf JS alətləri təbəqəsi（`ui/<name>/`，kiçik-təpələn adlandırma, məsələn [dom](../../ui/dom/)、[key](../../ui/key/)、[lazyMount](../../ui/lazyMount/)、[link](../../ui/link/)、[outTap](../../ui/outTap/)、[router](../../ui/router/)、[rx](../../ui/rx/)、[scrollHide](../../ui/scrollHide/)、[scrollSpy](../../ui/scrollSpy/)、[store](../../ui/store/)）：komponentlər arası təkrar istifadə olunan saf JS davranışlarını və alət məntiqini saxlayır; `_.styl` və `demo/` ehtiva etmir, birinci dərəcəli modul kimi `webc add`、CDN tək fayl idxalında iştirak edə bilər; nümayiş saytında istifadə məqsədinə görə「Saf skriptlər」və ya「Sorğular və marşrutlaşdırma」kimi kateqoriyalara bölünür
- Əsas stil komponentləri qatı (`style` sinfi, PascalCase adlandırması): məsələn, [Lg](../../ui/Lg/) (dizayn jetonları və şüşə materialı), [Bg](../../ui/Bg/) (qüsursuz kətan fonu), [Btn](../../ui/Btn/) (vahid düymə sistemi), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js`-də heç bir JS ixracı yoxdur, yalnız öz `_.styl` faylı və əsas stil komponentlərinin yan təsirlərini idxal edir
- İnteraktiv və məzmun komponenti təbəqəsi (`ui` növü, böyük kamel adlandırma): əsas stil komponentlərini və saf JS alət modullarını təkraristifadə edir, saf funksiya quraşdırma interfeysini eksport edir və qurudma müqaviləsini və ya idarəetmə toplusunu qaytarır (bir neçə müqavilə tuple-də olduqda `unmount` sona qoyulur, 4 və daha çox öğə olduqda adlandırılmış obyekt qaytarılır)
- Göstəriş saytının quraşdırma təbəqəsi [site/](../../site/): səhifə konfiqurasiyası [site.nt](../../site/site.nt), Pug quruluşu və giriş skripti saxlanılır, ümumi interaktivlik, primitivlər və tipografiya tamamilə `ui/` və ya `pkg/`-ə köçürülür
- Paylaşılan nümayiş tərtibatı [ui/_demo/](../../ui/_demo/)：`_` prefikslı qovluq komponentlərin `demo/` bölməsində nümunə məlumatları yaratmaq üçün istifadə olunan funksiya və ümumi üslubları（məsələn `.DemoRow`、`.DemoCol`、`.DemoMsg`）saxlayır; kompilyasiya və yayım prosesində alt xətt prefikslı qovluqlar avtomatik olaraq nəzərə alınmır

## 2. Skeleton və qovluq planlaşdırması

- Yeni yaratmazdan əvvəl [ui/](../../ui/) mövcud komponentlərini və [Komponent indeksini](./README.md#内置组件) yoxlayın, təkraristifadə oluna bilən əsas bacarıqları əvvəlcə təkraristifadə və ya genişləndirməyə üstünlük verin.
- Əvvəlcə adın [komponent qrupu](../../site/compGroup.js)nda qeydiyyatdan keçirin. Reponun kök qovluğunda `bun new motionCurve` əmrlini işlədərək camelCase adlandırma tərzdə saf skript komponenti yaradın. Scaffolding yalnız `_.js` və `i18n/zh/README.md` fayllarını yaradır. Nümunə funksiyasını əvəz edin; müstəqil importu və həqiqi çağırıcı tərəfini ayrıca yoxlayın. [ease](../../ui/ease/) və [textSegment](../../ui/textSegment/) bölmələrinə istinad edə bilərsiniz.
- Üslub və demo təqdimatı ilə birlikdə gələn komponentlər PascalCase adlandırma tərzdə adlandırılır; tam qovluq quruluşunu yaratmaq üçün aşağıdakı əmri işlədin.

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
  - Əməliyyatlar və sorğular: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Hadisələr və silinmə: `$on`, `$esc`, `$root`, `$un` (bir neçə silinmə funksiyasını birləşdirərək idempotent təmizləməni təmin edir), `$unPush` (yalnız funksiya tipli seçmə silinmə tutacaqlarını toplayır)
- `document.createElement` birbaşa çağırmaq qadağandır; dinamik siyahı alt düyünlərini təmizləmə və ya əvəzləmə zamanı `$rm` və ya `$clear` istifadə edin, `.textContent = ''`-ə etibar etməyin, brauzer və headless test mühitində davranışın eyni olmasını təmin edin.
- Komponentlər birbaşa biznes sorğusu göndərə bilməz. Tələb olunan interfeyslər mövqe üzrə `init(load, submit)`-ə ötürülür, eyni opsional funksiyanın callback-ləri mövqe üzrə bir dəfə `setXxx(a, b, c)`-ə ötürülür, bütün qrup şəklində qeydiyyata alınır və ləğv edilir. Demo lokal məlumat təqdim edir, rəsmi sayt sorğu callback-lərini özü yeridir. Tam nümunə üçün [Komponent İnkişaf Təlimatı](../../skill/webc.md) səhifəsinə baxın.
- Xarici siyahı və ya etiketləri qəbul edən komponentlər `(lang) => ...` yükləyicisini dəstəkləməli və ya `init(title, item_li)` kimi yerində yeniləmə əlçatma vasitələri təqdim etməlidir; müstəqil vəziyyət `setActive` vasitəsilə yenilənir, dil dəyişdirilərkən səhifə yenilənmədən dəyişikliklər sinxronlaşdırılır və istifadəçi qarşılıqlı əlaqəsinin vəziyyəti qorunur（ətraflı məlumat üçün [Çoxdillilik və sənədləşdirmə standartları](./i18n.md) sənədində baxın）.
- Komponentarası asılılıqlar birbaşa nisbi yol ilə import edilir (məsələn `import '../Btn/_.js'` və ya `import scrollHide from '../scrollHide/_.js'`), [dl.js](../../pkg/cli/src/cmd/dl.js) və `webc add` tranzitiv asılılıqları avtomatik həll edir.

## 4. Stil və ikonların yazılması (`ui/<Comp>/_.styl`)

- [Stil və seamsiz dizayn standartlarına](./styl.md) riayət edin, `Lg` dəyişən tokenlərini və `Btn`/`Badge` sinif adlarını üstünlüklə təkraristifadə edin, komponentarası `@import` qadağandır.

## 5. Müstəqil demo və sənədləşdirmənin yazılması

- Demo standartları [Demo və debug qılavuzuna](./demo.md), termin və README standartları [Çoxdilli və sənədləşdirmə standartlarına](./i18n.md) baxın.

## 6. Test və vizual qəbul

1. [ui.component.test.js](../../test/ui.component.test.js) faylında yeni komponentlər üçün vahid testləri əlavə edin; `ui/` qovluğunda əlavə və ya silmə, komponentlərarası asılılıqlarda dəyişiklik olduqda [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) və [cli.test.js](../../test/cli.test.js) fayllarını eyni vaxtda yeniləyin.
2. `bun test` əmrini işə salaraq komponentin davranışını, iki mərhələli quruluşu (`dl` -> `pub`), `add` asılılıqlarının quraşdırılmasını və nümayiş saytının qurulmasını yoxlayın.
3. `bun dev <Comp>` və `bun dev` əmrlərini icra edin, brauzerdə `http://127.0.0.1:3000` ünvanını açaraq masaüstü (`1280x800`) və mobil (`390x844`) versiyaları yoxlayın.

## 7. Yoxlama və çoxdilli tərcümə

- [JS kod standartı](../../skill/js.md) və [Dizayn və qüsursuz işləmə standartları](./styl.md) ilə müqayisə edərək təkrarlanan kodu və sinif adlarındakı ziddiyyətləri yoxlayın.
- Çin dilindəki sənəd və terminlərin son versiyası təsdiqləndikdən sonra `bun run tran` əmrini işə salaraq digər dillərdəki versiyaları sinxron yaradın.
