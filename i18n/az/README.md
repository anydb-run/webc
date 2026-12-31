# WebC · Veb komponent çərçivəsi

Çərçivəsiz minimal funksional veb komponent sistemi və çoxdilli statik sayt qurma alətlər dəstidir.

Hər modulun mənbə kodu, üslubları, çoxdilli terminləri və önizləmə girişləri ayrıca qovluqda saxlanılır; sıfır npm asılılığına malik, birbaşa yüklənib dəyişdirilə bilən və ya onlayn ünvan vasitəsilə idxal oluna bilən nativ ESM məhsullarına çevrilə bilər.

[oxc-parser](https://www.npmjs.com/package/oxc-parser) əsasında kompilyasiya mərhələsində `$i18n` çağırışları yenidən yazılır: inkişaf zamanı terminlər düymə adına görə götürülür, yayımda isə indeksə görə götürülür; dil dəyişdirilərkən arayüz mətni yerində yenilənir.

## Sürətli başlanğıc

Qlobal komanda sətiri alətini quraşdırın (əvvəlcə [Bun](https://bun.sh/) quraşdırılmalıdır):

```sh
bun i -g @webc.site/cli
```

Saytı ilkinləşdirin, komponent yaradın, yerli önizləmə aparın, tələb olunan ictimai komponentləri əlavə edin və statik saytı qurun:

```sh
# İş sahəsi kataloqunda yeni sayt başlat (webc və skill-i paralel klonlay/yenilə və avtomatik yumşaq keçid yarat)
webc init my-site

# Yeni komponent skeleti yaradın
webc new Alert

# Nümayiş saytını və ya tək komponent önizləməsini işə salın (http://127.0.0.1:3000 ünvanına daxil olun)
webc dev
webc dev Copy

# İctimai komponentləri və onların asılılıqlarını ext/webc qovluğuna yükləyin (package.json dəyişdirilmir)
webc add Copy Toast

# İki mərhələdə müstəqil komponent paketi qurun (dist/dl-dən mənbə kodu yükləmək, dist/pub-dan isə onlayn idxal və npm paketi əldə etmək mümkündür)
webc dl
webc pub

# Statik saytı qurun və önizləyin
webc site --preview
```

Həmçinin brauzerdə və ya frontend kodunda ikinci mərhələdə hazırlanmış məhsulu birbaşa idxal etmək mümkündür (təkcə üsluba aid komponentlər yalnız yan təsir üçün idxal olunur):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

WebC mənbə anbarında inkişat apararkən:

```sh
bun i
bun dev
bun test
```

## Sənəd naviqasiyası

Sürətli başlanğıc:

- [Sayt yaratmaq və inkişaf etdirmək](./start/init.md): aləti quraşdırmaq, saytı ilkinləşdirmək, qovluqların vəzifələri və yerli inkişaf əmrləri
- [Sayt konfiqurasiyası və sənəd təşkili](./start/site.md): `site.nt` marşrutları, `index.nt` və `name.md` qruplaşdırması, eləcə də şablonların əvəz edilməsi
- [Komponentlərin təkrar istifadəsi və simvolik keçidlərin idarə edilməsi](./start/add.md): `webc add` vasitəsilə simvolik keçidlərlə ictimai komponentlərdən təkrar istifadə və asılılıqların ötürülməsi

Komponent inkişafı:

- [Komponent inkişaf prosesi](./guide/dev.md): dörd səviyyəli təkrar istifadə arxitekturası, skelet yaradılması, məntiqin yazılması və qəbul prosesi
- [Üslub və qüsursuz dizayn standartları](./guide/styl.md): `Lg`/`Bg`/`Btn` əsas sistemi, sinif adları arasındakı toqquşmaların qarşısının alınması və maye şüşə standartı
- [Nümayiş yazma və səhvədnəmə bələdçisi](./guide/demo.md): arxa plan xidməti olmadan önizləmə, tələb olunan hallarda çoxdillilik, isti yeniləmə və brauzerdə qəbula gözləmə siyahısı
- [Kompilyasiya zamanı çoxdillilik və sənəd standartları](./guide/i18n.md): termin formatları, `$i18n` makrosu, dinamik məlumat mənbələrinin yenilənməsi və `webc tran` avtomatik tərcüməsi
- [Komponent səhifələri](../../ui/): yayımlanmış bütün modullara baxın və real vaxt interaktiv nümayişləri sınayın

Qurma və əməkdaşlıq:

- [Komponentlərin iki mərhələli yayımı və onlayn idxalı](./ship/pack.md): `webc dl`, `webc pub`, onlayn URL idxalı və müstəqil terminlərin kompilyasiyası
- [Statik saytın qurulması və yerləşdirilməsi](./ship/deploy.md): `page`, `s3` və `app` olmaqla üç rejim, indeksin yaradılması və göndərilmədən əvvəl yoxlama mərhələsi
- [Süni intellektlə əməkdaşlıq və Skill standartları](./ship/skill.md): `webc.skill` avtomatik inteqrasiyası, standartlar siyahısı və əməkdaşlıq dövrü

## Paket strukturu və qovluqlar

- [@webc.site/3d](../../pkg/3d/): WGSL şader sıxışdırıcısı, Rspack yükləyicisi və WebGPU yoxlama aləti; ətraflı məlumat üçün [üçölçülü alətlər sənədinə](../../pkg/3d/i18n/zh/README.md) baxın
- [@webc.site/cli](../../pkg/cli/): skelet yaradıcı, səhvədnəmə, tərcümə, iki mərhələli yayım, komponent yükləmə və sayt qurma komandaları; ətraflı məlumat üçün [komanda sətiri sənədinə](../../pkg/cli/i18n/zh/README.md) baxın
- [@webc.site/compile](../../pkg/compile/): `$i18n` sintaksis ağacı kompilyatoru, asılılıq skaneri və `.nt` dil paketi yoxlayıcısı
- [@webc.site/pugc](../../pkg/pugc/): Pug izomorfik şablon kompilyatoru; server tərəfli HTML və brauzer tərəfli artımlı DOM modulları yaradır
- [@webc.site/rsbuild](../../pkg/rsbuild/): Stylus yoxlamasını, başlanğıc generatorunu və `$i18n` kompilyasiya çevirməsini inteqrasiya edən [Rsbuild](https://rsbuild.dev/) plagini
- [@webc.site/site](../../pkg/site/): Pug və Markdown əsaslı statik sayt və çoxdilli alt-paket mühərriki; ətraflı məlumat üçün [sayt qurma interfeysi sənədinə](../../pkg/site/i18n/zh/README.md) baxın

Qovluqların vəzifələri:

- `ui/<modul_adı>/`: müstəqil şəkildə istinad edilə və yüklənə bilən bütün birinci dərəcəli modullar. Bunlar sırf JS alətləri (balaca əlifbadan başlayan adlandırma), əsas üslublar (böyük əlifbadan başlayan, yalnız üsluba aid yan təsir girişləri) və interaktiv/dizayn/üçölçülü komponentlər (böyük əlifbadan başlayan, `demo/` və `i18n/<dil>/` qovluqları daxil) olmaqla bölünür. Tam siyahıya [komponent səhifələrində](../../ui/) baxın.
- `site/`: nümayiş saytının yığılma qatı; [site.nt](../../site/site.nt) və Pug şablonları əsasında bütün saytın skeletini və interaktiv adalarını qurur.

## Süni intellekt üçün Skill standartları

Paylaşılan standartlar anbarı olan `webc.skill` proqramlaşdırma agentləri üçün dəqiqləşdirilmiş qaydaları ehtiva edir; `webc init my-site` əmrini icra etmək və ya alt saytda `bun i` əmrini çalışdırmaq (bu, `webc hook install` əmrini işə salır) hər iki halda üst kataloqdakı `../webc` və `../skill` repozitoriyalarını paralel klonlayacaq/yeniləyəcək və avtomatik nisbi yumşaq keçidlər yaradacaq. Tam standartlar siyahısı və əməkdaşlıq prosesi üçün [Süni intellekt əməkdaşlığı və Skill standartları](./ship/skill.md) sənədinə baxın; inkişafdan əvvəl [Daxili komponentlər üzrə sürətli baxış](../../skill/ls.md) sənədini birbaşa araşdıra bilərsiniz.

## Test və yoxlama

Anbarın kök qovluğunda `bun test` və `bun run check` əmrlərini işə salın. Bunlar `$i18n`-in kompilyasiya zamanı yenidən yazılmasını, asılılıq sərhədlərinin təcridini, başsız komponentlərin işləmə zamanı davranışını, Markdown/MathML parserlərini, iki mərhələli yayım qurmasını və statik sayt qurmasını əhatə edir. Tərcümə və yerləşdirmə üsulları haqqında ətraflı məlumatı [Kompilyasiya zamanı çoxdillilik və sənəd standartları](./guide/i18n.md), [Statik saytın qurulması və yerləşdirilməsi](./ship/deploy.md) və [Komanda sətiri sənədi](../../pkg/cli/i18n/zh/README.md) bölmələrində tapın.
