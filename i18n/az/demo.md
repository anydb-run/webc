# Nümunə yazma və səhvaxtarma bələdçisi

Hər bir komponent `ui/<Comp>/demo/` altında arxa plan serveri tələb etmədən, ilkin əlaqə zənciri və çoxdilli uyğunlaşdırma olmadan müstəqil önizləməyə malikdir; bu, ayrı-ayrılıqda səhvaxtarma və brauzer avtomatlaşdırılmış qəbulunu asanlaşdırır.

## 1. Nümunə yazma qaydaları (`ui/<Comp>/demo/`)

- Başlanğıc fayl `demo/_.js` sırf `(dom) => unmount` funksiyasını ixrac edir; yığışdırma zamanı `$un([...], () => $rm(dom, wrap))` vasitəsilə komponenti, `i18n` abunəliklərini və DOM düyünlərini təmizləyin.
- Nümunə mətni `demo/i18n/zh/_.nt` faylında yazılır və `$i18n` vasitəsilə yerində yenilənir (təbii dil strukturlarını kodlaşdırmaq qadağandır; eləcə də `demo/i18n/` mövcud olmadıqda komponentin öz `_.nt` faylından başqa yerdə istifadə etmək icazə verilmir).
- Ümumi konteyner tərtibatında əvvəlcə [ui/_demo](../../ui/_demo/_.js) komponentlərindən (məs. `DemoRow`, `DemoCol`, `DemoMsg`) istifadə edin; komponent nümunəsinə xas üslubları `demo/_.styl` faylında yazın, nümayiş məqsədli aralıqları, fonları və ya çərçivələri komponentin öz `_.styl` faylına əksinə yazmaq qadağandır.
- `demo/_.styl` faylında `@import '../_.styl'` və ya komponentlər arası `@import` yazmaq qadağandır; nümayiş olunan komponent və asılı komponentlər JS `import` vasitəsilə daxil edilməlidir.
- Əsas vəziyyətləri və tipik qarşılıqlı təsirləri simulyasiya olunmuş məlumatlarla göstərin, təkrarlanan və artıq elementlərdən çəkinin:
  - Nümunədə komponent adını, uzun izahı və ya «Çin / İngilis» dil dəyişdirmə düyməsini təkrar yazmayın
  - Nümayiş saytının yuxarı panelinə [I18n](../../ui/I18n/) inteqrasiya olunmuşdur; tək komponenti `bun dev <Comp>` ilə səhvaxtarkən [dev.js](../../pkg/cli/src/cmd/dev.js) sağ yuxarı küncdə ümumi dil dəyişdirmə elementini avtomatik yerləşdirir
  - Modal pəncərə tipli komponentlər (məs. [Box](../../ui/Box/)) düymə kliklənməsi ilə işə salınmalıdır; yerləşdirilərkən avtomatik açılaraq bütün səhifəni örtməsinlər

## 2. Yerli səhvaxtarma əmrləri

- Bütün kitabxananın nümayiş saytının önizləməsini işə salın (`ui/` komponentləri və maddələri əlavə ediləndə və ya dəyişdiriləndə indeks avtomatik yenidən qurulur və isti yeniləmə həyata keçirilir):

```sh
bun dev
```

- Tək komponentin təcrid olunmuş önizləməsini işə salın (HMR və maddələrin isti yenilənməsini dəstəkləyir):

```sh
bun dev Copy
```

- Brauzerdə vahid şəkildə `http://127.0.0.1:3000` ünvanına daxil olun (`localhost` əvəzinə `127.0.0.1` istifadə edin).

## 3. Brauzer qəbul siyahısı

- Konsolda və şəbəkə sorğularında 4xx/5xx xətası və ya skript anomaliyası olmadığına baxın.
- Həm masaüstü (`1280x800`), həm də mobil (`390x844`) görünüşdə üfüqi sürüşdürmə zolağının aşması yoxdur.
- Dillər (məs. Çin / İngilis / Yapon / Ərəb RTL) dəyişdirildikdə nümunə başlığı, düymələr və vəziyyət mətnləri yerində sinxron yenilənir.
- Tablar, açılan seçimlər, pəncərələrin açılması və Esc/qalxanla bağlanması, kopyalama əks-əlaqəsi, axtarış filtrləri və klaviatura naviqasiyası normal işləyir.
- Kart siyahıları, giriş sahələri, kod blokları və ikon düymələrinin kənarları düzgün düzülüb, mətn sıxılaraq sətrə keçmir.
