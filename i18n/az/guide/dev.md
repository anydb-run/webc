# Komponenta inkişaf axını

Dört mərtəbəli təkrar istifadə olunan komponent arxitekturası və inkişaf dövrü.

## 1. Mərtəbləşmə və ümumi kodun təkrar istifadəsi

- Platform primitivləri səviyyəsi [pkg/](../../../pkg/): kompilator, çalışma vaxtı primitivləri və build alətləri saxlanılır, vizual tema və biznes məntiqi yazılmır
- Təmiz JS alətlər səviyyəsi (`ui/<name>/`, camelCase adlandırma, məs. [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): komponentlər arası təkrar istifadə olunan təmiz JS davranışları və alət məntiqi saxlanılır; `_.styl` və `demo/` saxlanmır, birinci dərəcəli modul kimi `webc add`-a, CDN tək fayl idxalına qatıla bilər, təqdimat saytında məqsəyə görə «Təmiz skript» və ya «Sorğu və marşrutlaşdırma» kimi qruplara aid edilir
- Əsas stil komponentləri səviyyəsi (`style` sinfi, PascalCase adlandırma): məs. [Lg](../../../ui/Lg/) (dizayn tokenləri və şüşə materialı), [Bg](../../../ui/Bg/) (dizisiz kanvas fonu), [Btn](../../../ui/Btn/) (birmənalı düymə sistemi), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); `_.js` heç bir JS idxalına malik deyil, yalnız öz `_.styl` və əsas stil komponentlərinin yan təsir idxalını həyata keçirir
- İnteraktiv və məzmun komponentləri səviyyəsi (`ui` sinfi, PascalCase adlandırma): əsas stil komponentləri və təmiz JS alət modullarını təkrar istifadə edir, təmiz funksiya montaj interfesini idxal edir və sökmə əməliyyat əlini və ya idarəetmə dəstini qaytarır (bir neçə əməliyyat əli korpusunda `unmount` axırda yerləşir, 4 və ya daha çox ədəd olduqda adlandırılmış obyekt qaytarılır)
- Təqdimat saytının yığma səviyyəsi [site/](../../../site/): səhifə konfiqurasiyası [site.nt](../../../site/site.nt), Pug skeleti və giriş skriptləri qorunur, ümumi interaktivlik, primitivlər və tipografiya tamamilə `ui/` və ya `pkg/`-ya köçürülür
- Ümumi demo tipografyası [ui/_demo/](../../../ui/_demo/): `_` prefikslə qovluq komponentin `demo/` üçün nümunə məlumatı generasiya funksiyaları və ümumi yerləşdirmə stilləri (məs. `.DemoRow`, `.DemoCol`, `.DemoMsg`) üçün istifadə olunur, kompilyasiya və paylaşdırma prosesləri altıxətt prefikslə qovluqları avtomatik ignor edir

## 2. Karkas və qovluq planlaşdırması

- Yeni yaradılışdan əvvəl [ui/](../../../ui/) mövcud komponentlərini və [Komponent sürətli axtarışı](../../../skill/ls.md) nəzərdən keçirin, təkrar istifadə oluna bilən əsas imkanları əvvəlcə təkrar istifadə edin və ya genişləndirin.
- Karkas avtomatik [Komponent qruplarını](../../../site/compGroup.js) yeniləyir. CamelCase alətlər `cat_js`-a, PascalCase komponentlər `cat_ui`-a aid edilir, `--cat` ilə mövcud qrup göstərmək də olar. Reponun kök qovluğunda `bun new motionCurve` işlədirərək camelCase təmiz skript komponenti yaradın. Karkas yalnız `_.js` və `i18n/zh/README.md` yaradır. Nümunə funksiyasını əvəz edin, müstəqil idxalı və həqiqi çağırışçı ayrıca yoxlayın. [ease](../../../ui/ease/) və [textSegment](../../../ui/textSegment/)-a baxa bilərsiniz.
- Stil və demo ilə komponentlər üçün PascalCase adlandırma istifadə olunur, tam qovluq strukturu yaratmaq üçün aşağıdakı əmri işlədin.

```sh
bun new Alert
```

- Qovluq strukturu razılaşması:
  - `ui/<Comp>/_.js`: komponentin əsas girişi
  - `ui/<Comp>/_.styl`: komponent stili
  - `ui/<Comp>/demo/`: müstəqil önizləmə girişi və `demo/i18n/zh/_.nt` demo terminləri (`dl`/`pub` və `add` avtomatik ignor edilir)
  - `ui/<Comp>/i18n/zh/_.nt`: komponentin Çin dilində terminləri (yalnız komponentin özündə istifadə olunan mətnlər qoyulur)
  - `ui/<Comp>/i18n/zh/README.md`: komponentin Çin dilində təsviri sənəd
  - `ui/<Comp>/svg/`: komponentin öz SVG ikonları (tələbə görə yaradılır)

## 3. Komponent məntiqinin yazılması (`ui/<Comp>/_.js`)

- İnkişafdən əvvəl [JS kod standartlarını](../../../skill/js.md) oxuyun (təmiz funksiya, `class`-sız, ox funksiyaları, birləşdirilmiş `const` elanları, siyahı dəyişənləri `_li` ilə bitir, ingilis dilində şərhlər).
- Nod, sorğu və təmizləmə primitivləri bircə [dom](../../../ui/dom/)-dan (`../dom/_.js`) idxal olunur:
  - Konteynerlər və qeydlər: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Əməliyyatlar və sorğular: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Hadisələr və sökmə: `$on`, `$esc`, `$root`, `$un` (bir neçə sökmə funksiyasını birləşdirir və idempotent təmizliyi təmin edir), `$unPush` (yalnız funksiya tipinə aid opsional sökmə əllərini toplayır)
- Birbaşa `document.createElement` çağırmaq qadağandır; dinamik siyahının alt nodlarını təmizləmək və ya əvəzləmək üçün `$rm` və ya `$clear` istifadə edin, `.textContent = ''`-a təyinatdan çəkin, brauzer və headless test mühitində davranışın eyni olmasını təmin edin.
- Komponent birbaşa biznes sorğusu göndərə bilməz. Zəruri interfeyslər mövqeyə görə `init(load, submit)`-ə verilir, eyni opsional funksionallığın geri çağırışları mövqeyə görə bir dəfə `setXxx(a, b, c)`-ə verilir, bütün qrupun qeydiyyatı və ləğvi edilir. Demo lokal məlumat təqdim edir, rəsmi sayt sorğu geri çağırışlarını özbaşına daxil edir. Tam nümunə [Komponent inkişaf əmrlərində](../../../skill/webc.md) göstərilib.
- Xarici siyahı və ya etiketləri qəbul edən komponent `(lang) => ...` yükləyicisini dəstəkləməli və ya `init(title, item_li)` kimi yerində yeniləmə əlilərinə malik olmalıdır. Müstəqil vəziyyət `setActive` vasitəsilə yenilənməli, dil dəyişdirilərkən səhifə yenilənmədən dəyişikliklərin sinxronlaşdırılması və istifadəçi qarşılıqlı əlaqəsi vəziyyətinin qorunması təmin edilməlidir (ətraflı məlumat üçün [Çoxdilli və sənədləşdirmə standartları](./i18n.md) bölməsinə baxın).
- Komponentlər arası asılılıqlar birbaşa nisbi yollarla idxal edilməlidir (məsələn, `import '../Btn/_.js'` və ya `import scrollHide from '../scrollHide/_.js'`). [dl.js](../../../pkg/cli/src/cmd/dl.js) və `webc add` asılılıqları avtomatik olaraq təhlil edib ötürəcək.

## 4. Üslub və ikonların yazılması (`ui/<Comp>/_.styl`)

- [Üslub və qüsursuz dizayn standartları](./styl.md) qaydalarına riayət edin, əsasən `Lg` dəyişən tokenlərindən və `Btn`/`Badge` sinif adlarından istifadə edin. Komponentlər arası `@import` qətiyyən icazə verilmir.

## 5. Müstəqil nümayiş və sənədləşdirmənin yazılması

- Nümayiş standartları üçün [Nümayiş və əliləşdirmə bələdçisi](./demo.md) bölməsinə, maddələr və README standartları üçün isə [Çoxdilli və sənədləşdirmə standartları](./i18n.md) bölməsinə baxın.

## 6. Test və vizual qəbul

1. [ui.component.test.js](../../../test/ui.component.test.js) faylında yeni komponentin vahid testlərini əlavə edin; `ui/` kataloqunda əlavə və ya silmələr, habelə komponentlər arası asılılıqlarda dəyişikliklər baş verdikdə [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) və [cli.test.js](../../../test/cli.test.js) fayllarını da sinxron yeniləyin.
2. `bun test` əmrini işə salaraq komponentin davranışını, iki mərhələli quruluşu (`dl` -> `pub`), `add` vasitəsilə asılılıqların quraşdırılmasını və nümayiş saytının qurulmasını yoxlayın.
3. `bun dev <Comp>` və `bun dev` əmrlərini işə salaraq brauzerdə `http://127.0.0.1:3000` ünvanını açın və masaüstü (`1280x800`) ilə mobil (`390x844`) versiyaları yoxlayın.

## 7. Yenidən yoxlama və çoxdilli tərcümə

- [JS kod standartları](../../../skill/js.md) və [Üslub və qüsursuz dizayn standartları](./styl.md) ilə müqayisə edərək təkrarlanan kodu və sinif adları ziddiyyətlərini yoxlayın.
- Çin dilindəki sənədləşdirmə və maddələrin yekunlaşdırıldığına əmin olduqdan sonra `bun run tran` əmrini işə salaraq digər dillərdəki versiyaları sinxron şəkildə yaradın.
