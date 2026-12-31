# Nümunə yazma və səhvaxtma bələdçisi

Hər komponent `ui/<Comp>/demo/` altında müstəqil önizləməyə malikdir; arxa ucluq əlaqəsi olmadan və çoxdilli uyğunlaşdırma təmin olunur ki, müstəqil səhvaxtma və brauzerdə avtomatlaşdırılmış qəbulu asanlaşsın.

## 1. Nümunə yazma qaydaları (`ui/<Comp>/demo/`)

- Başlanğıc fayl `demo/_.js` sırf `(dom) => unmount` funksiyasını ixrac edir; silmə zamanı komponenti, `i18n` abunəliklərini və DOM düyünlərini `$unRoot(wrap, [...])` vasitəsilə təmizləyin.
- Nümunə mətnləri `demo/i18n/zh/_.nt` faylında yazılır və `$i18n` vasitəsilə yerində yenilənir (təbii dil strinqlərini sərt kodlaşdırmaq, eləcə də `demo/i18n/` mövcud olmadıqda komponentin öz `_.nt` faylından kənar istifadə etmək qadağandır).
- Ümumi konteyner tərtibatında əvvəlcə [ui/_demo](../../../ui/_demo/_.js) komponentlərindən (məsələn, `DemoRow`, `DemoCol`, `DemoMsg`) istifadə edin; komponent nümunəsinə xas üslubları `demo/_.styl` faylında yazın, nümayiş məqsədli aralıqları, fonları və ya çərçivələri komponentin öz `_.styl` faylına əks istiqamətdə yazmaq qadağandır.
- `demo/_.styl` faylında `@import '../_.styl'` və ya komponentlər arası `@import` yazmaq qadağandır; nümayiş olunan komponentlərdən və asılı komponentlərdən JS `import` vasitəsilə istifadə edin.
- Əsas vəziyyətləri və tipik qarşılıqlı təsirləri simulyasiya olunmuş məlumatlarla göstərin, təkrarlanan və artıq elementlərdən çəkinin:
  - Nümunədə komponent adını, uzun izahları və ya «Çin / English» dil dəyişdirmə düyməsini təkrar yazmayın.
  - Saytın yuxarı panelində [I18n](../../../ui/I18n/) artıq inteqrasiya olunmuşdur; tək komponenti `bun dev <Comp>` ilə səhvaxtarkən [dev.js](../../../pkg/cli/src/cmd/dev.js) sağ yuxarı küncdə avtomatik olaraq ümumi dil dəyişdirmə elementini yerləşdirir.
  - Modal pəncərə tipli komponentlər (məsələn, [Box](../../../ui/Box/)) düymə klikləməsi ilə işə salınmalıdır; yerləşdirilərkən avtomatik açılaraq bütün səhifəni örtməsinlər.

## 2. Yerli səhvaxtma əmrləri

- Bütün kitabxananın nümayiş saytını işə salın (`ui/` komponentləri və maddələri əlavə ediləndə və ya dəyişdiriləndə indeks avtomatik yenidən qurulur və isti yeniləmə həyata keçirilir):

```sh
bun dev
```

- Tək komponentin təcrid olunmuş önizləməsini işə salın (HMR və maddələrin isti yenilənməsini dəstəkləyir):

```sh
bun dev Copy
```

- Brauzerdə vahid şəkildə `http://127.0.0.1:3000` ünvanına daxil olun (`localhost` əvəzinə `127.0.0.1` istifadə edin).

## 3. Brauzer qəbulu yoxlama siyahısı

- Konsolda və şəbəkə sorğularında 4xx/5xx və ya skript xətalarının olmadığını yoxlayın.
- Həm masaüstü (`1280x800`), həm də mobil (`390x844`) görünüşdə üfüqi sürüşdürmə zolağının aşması olmasın.
- Dillər (məsələn, Çin / İngilis / Yapon / Ərəb RTL) dəyişdirildikdə nümayiş başlığı, düymələr və vəziyyət mətnləri yerində sinxron şəkildə yenilənsin.
- Sekmeler, açılan seçimlər, pəncərələrin açılması və Esc/qalxanla bağlanması, kopyalama əks-əlaqəsi, axtarış filtrləməsi və klaviatura naviqasiyası normal işləsin.
- Kart siyahıları, giriş sahələri, kod blokları və ikon düymələrinin kənarları düzülüşə uyğun olsun; mətn sıxılaraq sətirə keçməsin.
