# @webc.site/compile

JS-i OXC vasitəsilə parçalayın, idxal bağlamalarını müəyyənləşdirmək üçün eslint-scope-dan istifadə edin, mənbə kodunu MagicString ilə dəyişdirin və mənbə xəritəsi yaradın.

Üç əsas kompilyasiya tapşırığını yerinə yetirir: komponent daxilində `$i18n` çağırışlarının yenidən yazılması, `.nt` tərcümə girişlərinin yoxlanıb sıx dil paketinə paketlənməsi və mənbə kodunun nisbi və üçüncü tərəf paket asılılıqlarının skanlanması.

## İstifadə

Nümunə [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js)-dən:

```js
import { mkdirSync, mkdtempDisposableSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nFile } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/dep_li.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-compile-'))
const cwd = tmp.path,
  dir = join(cwd, 'ui/Demo'),
  file = join(dir, '_.js'),
  src =
    "import { $i18n } from '../$i18n/_.js'\n" +
    'export default (el, name) => $i18n(hello => { el.textContent = hello(name) })'

for (const [lang, text] of [
  ['zh', 'Salam,'],
  ['en', 'Hello, ']
]) {
  const folder = join(dir, 'i18n', lang)
  mkdirSync(folder, { recursive: true })
  writeFileSync(join(folder, '_.nt'), 'hello: ' + text + '$[name]\n')
}

await checkNt(['ui'], cwd)
const { manifest, asset_li } = await compileNt(['ui'], { cwd }),
  { code } = await i18nFile(src, file, cwd, 'zh', { mode: 'prod', manifest })

console.log(code, importScan(code, file))
console.log(asset_li.map(({ filename }) => filename))
```

## İnterfeys

### i18nFile

`@webc.site/compile` modulundan idxal edin. Kompilyator `$i18n/_.js` faylından nisbi yolla idxal olunan `$i18n`-i tanıyır və idxal təxəllüslərini dəstəkləyir. Daxili funksiyada eyni adda olan parametr və ya lokal dəyişən əvvəlki halında saxlanılır. Makro yalnız birbaşa çağırıla bilər və bir ox funksiyası qəbul edir. Makronu başqa dəyişənə təyin etmək, ona bir neçə real arqument ötürmək və ya destruktiv təyin etmə ilə istifadə etmək `ERR_MACRO_ARG` xətasını yaradır. Arqument adları mütləq mənbə lüğətində olmalıdır.

- `i18nFile(code, file_path, root, from_lang, options)` funksiyasında `code` modulun mənbə kodu, `file_path` modulun mütləq yolu, `root` komponentin kök qovluğu, `from_lang` isə mənbə dilidir. `options` obyekti `mode`, `manifest` və `demo_manifest` parametrlərini ehtiva edir; `mode` `dev`, `prod` və ya `comp` ola bilər; son ikisi `compileNt` tərəfindən yaradılan manifestdir. Makro idxal edilmədikdə `undefined` qaytarılır və çağırıcı mətni əvvəlki halında saxlayır. Makro tapıldıqda `{ code, map }` qaytarılır; müstəqil komponent rejimi `comp` mənbə xəritəsi yaratmadığından `map` `null` olur.
- Kompilyator mənbə lüğətini cari moduldan yuxarıya doğru, `demo/` qovluğuna və ya layihənin kök qovluğuna qədər axtarır. Komponentin giriş faylı və alt qovluqlardakı köməkçi modullar da eyni qaydaya tabedir.
- İnkişaf rejimi `dev` açar adlarını birbaşa mənbə lüğəti ilə yoxlayır, açar adlarına görə destruktiv təyin etmə aparır və `$i18n/dev.js` faylından `i18nDev`-i avtomatik idxal edir. İsti yeniləmə zamanı maddələrin sırasını dəyişmək mümkündür. `devLangCode` yalnız soruşulan komponenti və dili kompilyasiya edir.
- İstehsal geri çağırışları mənbə lüğətindəki rəqəmsal indekslərə görə destruktiv şəkildə parçalanır. Əgər `copy`-nin indeksi 0, `failed`-in indeksi isə 2-dirsə, `(failed, copy) => …` geri çağırışı `({2:failed,0:copy}) => …` şəklində kompilyasiya olunur.
- İstehsal rejimi `prod` `manifest` əsasında `i18nReg` yaradır, `demo_manifest` əsasında isə onlayn nümayiş üçün `i18nDemo` yaradır. Müstəqil komponent rejimi `comp` komponentin öz dil paketini tapmaq üçün `i18nComp(import.meta.url, …)` funksiyasından istifadə edir.

`@webc.site/compile/intl/compile.js` faylından idxal edilən dil kompilyasiyası üçün köməkçi funksiya:

- `devLangCode(comp_dir, from_lang, lang)`: komponentin mənbə lüğətini və göstərilən dilə aid maddələri oxuyaraq inkişaf rejimi üçün dil paketi modul kodu qaytarır. Hədəf dil mövcud deyilsə, mənbə dilinə geri qayıdılır.
- `compRead(dir, from_lang)`: komponentin bütün dillərini oxuyaraq `{ keys, lang_li, fb_li, lang_map }` qaytarır; mənbə lüğəti mövcud deyilsə `undefined` qaytarılır. `keys` açar adlarından rəqəmsal indekslərə keçid xəritəsi, `lang_map` isə dillərdən lüğət obyektlərinə keçid xəritəsidir.

### Müstəqil komponentlərin yayımlanması

`webc dl` hər komponentin öz lüğətini birbaşa oxuyur və `compAssets`-dən istifadə edərək dil paketləri yaradır; bu, rekursiv axtarışı və alt qovluqlardakı maddələrin qarışmasını aradan qaldırır.

`@webc.site/compile/pub.js` faylından `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])` funksiyasını idxal edin. `code` yayımlanacaq modulun mənbə kodu, `comp` komponentin adıdır; göstərilmədikdə paylaşılan blok kimi emal olunur. `min_css` `cssLoad` çağırışına daxil edilən stil mətni, `svg_hash_li` isə modulun başlanğıcında idxal edilməli paylaşılan SVG hash-lərinin siyahısıdır. Funksiya dəyişdirilmiş mənbə kodu stringini qaytarır: yükləmə versiyasındakı nisbi yolları CDN yolları ilə əvəz edir, CSS-i və paylaşılan SVG-ləri daxil edir və idxal olunan `i18nComp` çağırışını `./i18n/<comp>/` ünvanına yönləndirir.

Komponentin qlobal standart konfiqurasiyası eyni kataloqdakı `default.js` faylında saxlanılır. `webc dl` redaktə oluna bilən mənbə kodunu saxlayır və onun asılılıqlarını toplayır; `webc pub` isə giriş faylını `komponent_adı.default.js` şəklində yayımlayır və `./_.js` və digər komponentlərə edilən nisbi idxalları eyni vaxtda yenidən yazır.

### Fayl və tip alətləri

`@webc.site/compile/fs.js`-dən idxal olunur:

- `posNorm(path_str)`: yolları vahid şəkildə POSIX formatında müsbət eğik xətlərlə ifadə olunmuş forma çevirir; boş string üçün `'.'` qaytarılır.
- `realDir(path_str)`: simvolik keçidlər həll edildikdən sonra real qovluq yolunu normallaşdırır; yol mövcud deyilsə, həll edilmiş mütləq yolu qaytarır.
- `isDir(path_str)`: yolun mövcud olub-olmadığını və qovluq olub-olmadığını yoxlayır.
- `isPathIn(parent, child)`: `child` yolunun `parent` daxilində yerləşib-yerləşmədiyini və ya `parent` ilə eyni olub-olmadığını yoxlayır.
- `dirClean(dir)`: qovluğu rekursiv şəkildə silib sonra yenidən boş qovluq yaradır.
- `fileCopy(src, dst)`: hədəfin ana qovluğunu yaradır və faylı köçürür.
- `sha(input, len = 12, enc = 'base64url')`: kəsilmiş SHA-256 xülasəsini hesablayır.
- `csvSplit(li = [])`: vergüllə ayrılmış arqumentlər siyahısını parçalayır, təkrarları və boş elementləri aradan qaldırır.
- `pkgVerRead(dir, fallback = '0.1.0')`: hədəf qovluqdakı `package.json` faylından versiya nömrəsini oxuyur.

`@webc.site/compile/escape.js` faylından `attrEsc(val)`, `htmlEsc(val)` və `xmlEsc(val)` funksiyalarını idxal edin; bunlar müvafiq olaraq atribut qiymətlərini, HTML mətnini və XML mətnini qaçış simvolları ilə kodlayır. Hər üçü `&`, `<`, `>` və `"` simvollarını qaçırır; son ikisi ayrıca tək tırnağı müvafiq olaraq `&#39;` və `&apos;` şəklində kodlayır.

`@webc.site/compile/type.js` faylından tip yoxlama funksiyaları `isStr(val)`, `isArr(val)`, `isBuf(val)` və `isObj(val)` idxal edin. Onlar əsas tipləri konstruktor əsasında müəyyən edir, `typeof` operatorundan və cross-realm yoxlamalarından istifadə etmir.

### Axtarış və AST alətləri

`@webc.site/compile/scan.js` faylından idxal olunanlar:

- `dirSubList(dir)`: qovluqdakı adlarına görə sıralanmış və nöqtə ilə başlayan elementlər istisna olunan alt qovluq adları siyahısını qaytarır.
- `walkFiles(dir, skip_name = '')`: qovluğun altındakı bütün fayl yollarını rekursiv şəkildə qaytarır və üst səviyyədəki adı göstərilən elementi istisna edə bilər.
- `compScan(ui_root)`: `_.js` və ya `_.styl` ehtiva edən komponent qovluqlarını skan edir və `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }` siyahısını qaytarır.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`: komponentlərdəki və əlavə qovluqlardakı dil kodlarını birləşdirərək sıralanmış və təkrarlardan təmizlənmiş siyahı qaytarır. `comp_li` ilə mövcud `compScan` nəticələrini yenidən istifadə etmək olar.

`@webc.site/compile/ast.js` faylından idxal edin:

- `jsParse(code, file_path = 'input.js', range = false)`: oxc-dan istifadə edərək ESM-i parslayır və proqramın AST-sini qaytarır; sintaksis xətası olduqda `[ERR_MACRO_ARG, file_path, message]` istisnası yaradır.
- `astVisit(program, handlers)`: oxc `Visitor` vasitəsilə AST-ni gəzir; `handlers` düyün növlərini açar kimi istifadə edir.

### compileNt

`@webc.site/compile/nt.js` faylından `compileNt` və `checkNt` funksiyalarını idxal edin. Qovluq siyahısı ilk parametr kimi verilir. Hər çağırış konfiqurasiyanı ayrıca oxuyur və kompilyasiyalar paralel aparıla bilər.

`await compileNt(dir_li, options)` göstərilən qovluqlardakı `i18n/<dil>/_.nt` terminlərini skan edir və [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) ilə [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) vasitəsilə onları dil paketlərinə kompilyasiya edir:

- `options` göstərilməyə bilər. `cwd` default olaraq cari iş qovluğunu götürür, `from_lang` default olaraq `zh`, `mode` default olaraq `prod`, `suffix` isə default olaraq `.js` olur.
- `accept(dir)` kataloqa daxil olmaqdan əvvəl onun skan edilə-ediləbilməyəcəyinə qərar verir. `dict_map` ötürüldükdə təhlil edilmiş lüğətlər kataloq üzrə saxlanılaraq eyni qurulumda təkrar istifadə oluna bilər. Sayt resursları yekun baytlara görə adlandırır; `suffix: null` təyin edildikdə aralıq fayl adları üçün heş hesablaması atlanır.
- default olaraq nümayişlər keçirilmir. Nümayişləri əlavə etmək üçün `include_demo: true`, yalnız nümayişləri kompilyasiya etmək üçün isə `demo_only: true` istifadə edin. Yalnız nümayişlər kompilyasiya edilərkən nümayiş lüğətinin olmamasına icazə verilir və boş siyahı ilə boş resurs siyahısı qaytarılır. Digər rejimlərdə mənbə lüğəti tapılmadıqda xəta yaradılır.
- ESM modulları çıxış kimi verilir, ehtiyac əsasında HTML qaçış simvolları daxili şəkildə kodlaşdırılır. Hər bir `manifest` qeydi komponent nömrəsi `id`, açar adlarından indekslərə uyğunlaşdırma `keys` və dil siyahısı `lang_li` ehtiva edir. Lüğət bütün mənbə dili açarlarını saxlayır və onları mənbə faylının sırasına uyğun düzür.
- `dev` rejimi komponentlər üzrə açar adları obyektlərini çıxış kimi verir və isti yeniləmə zamanı maddələrin əlavə edilməsi və yenidən sıralanmasını dəstəkləyir. `comp` rejimi müstəqil komponentlər və onlayn nümayişlər üçün indeks üzrə oxunan massivlər çıxış verir. Hər iki halda fayl yolu `<comp_key>/<lang>.js` şəklindədir.
- `prod` rejimi əsas komponent massivlərini dil üzrə birləşdirir və fayl adı kimi SHA-256-nın ilk 12 simvolunun base64url kodlaşdırılmasından istifadə edir; çatışmayan maddələr avtomatik olaraq mənbə dilinin ehtiyat məzmunu ilə doldurulur və `diag_li` siyahısına qeyd olunur
- `{ manifest, asset_li, diag_li }` qaytarır

### checkNt

`await checkNt(dir_li, cwd, from_lang)` komponent və nümayiş lüğətlərini yoxlayır. İş qovluğu göstərilmədikdə cari qovluqdan istifadə olunur. Mənbə dili göstərilmədikdə bütün dillər, dil göstərildikdə isə yalnız həmin dil yoxlanılır.

- Hər dil qovuzunda cəmi bir `_.nt` fəylinin mövcudluğu, açar adlarının identifikator normlarına uyğunluğu və qiymətlərin yalnız simvol zənciri və ya simvol zənciri massivləri olması icbari edilərək [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) dəyişən yuvalarının qanuniliyi yoxlanılır

### Asılılıqların skanlanması və yoxlanılması

`@webc.site/compile/dep_li.js`-dən istifadə olunur:

- `specScan(code, file_path)` nisbi yolu, tam modul adını, ixracın olub-olmadığını və standart ixracın olub-olmadığını qaytarır; statik idxalları, yenidən ixracları, eləcə də simvollarla və ya interpoliyasız şablonlarla istifadə olunan dinamik idxalları müəyyən edir.
- `importScan(code, file_path = 'input.js')`: statik `import` və mətn dinamik `import()` əmrələrini təhlil edir, `{ rel_li, pkg_li }` qaytarır, avtomatik mənimsəmələri aradan qaldırır və `node:` və `bun:` daxili protokolları süzür

`@webc.site/compile/source.js` faylından `depGraph` və `depWalk` funksiyalarını idxal edin.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` yerli və xarici komponentlərin kök direktoriyalarını siyahıya alır. `alias_root` isə `@webc.site/ui/` ünvanının istinad etdiyi direktoriyadır. Simvolik keçidlər layihə daxilindəki məntiqi yolları qoruyub saxlayır.
- `scan(file)` hər quruluşda eyni faylı yalnız bir dəfə təhlil edir, istinad və ixrac məlumatlarını qoruyub saxlayır, sintaksis ağacını isə sərbəst buraxır. `expand(spec, follow)` virtual modullara və çərçivə təxəllüslərinə uyğun faylları əlavə edə bilər.
- `dependencies(dir, demo = false, entry_li = [])` direktoriyanı və əlavə giriş nöqtələrini skan edir, komponent direktoriyalarından aralıq yollara uyğunluq xəritəsini qaytarır. Demo direktoriyaları standart olaraq keçilir, lakin açıq şəkildə idxal edilmiş demo faylları yoxlamaya daxil edilir.
- `depWalk` hər yeni direktoriyaya çatdıqda `check(dir, chain)` çağırır. Nəticələr asılılıqlar əvvəl gəlsin şərtinə uyğun olaraq düzülür. Skanlaşdırma statik idxalları, təkrar ixracları, dinamik idxalları, resurs ünvanlarını, üslubları və şablon daxil etmələrini əhatə edir. Literal olmayan dinamik idxallar zamanında yüklənməli olduqları açıq şəkildə işarələnməlidir.

### SVG resurs alətləri

- `@webc.site/compile/svgDataUrl.js` faylı default olaraq `svgDataUrl(source)` funksiyasını ixrac edir: sadə SVG-lərdəki boşluqları və tırnaqları sıxır və birbaşa CSS-ə yazıla bilən `data:image/svg+xml,` ünvanı qaytarır. Mətn, CDATA və ya qarışıq tırnaqlar olduqda ilkin struktur saxlanılır.
- `@webc.site/compile/svgShare.js` faylı default olaraq `svgShare(css_map, share)` funksiyasını ixrac edir: `css_map` resurs açarlarından CSS mətnlərinə uyğunluq xəritəsidir; `share(hash, definition, owner_set)` isə paylaşılacaq SVG tərifinin heşini, `--w_<hash>` dəyişən tərifini və ona aid resurs açarları çoxluğunu qəbul edir. Təkrar istifadə olunan tək bir resurs üçün tərif öz CSS tabellasında saxlanılır, bir neçə resurs tərəfindən ortaq istifadə olunan təriflər isə geri çağırma funksiyasına təhvil verilir; funksiya `css_map` obyektini yerində yeniləyir.

### Xəta kodları və sabitlər

`@webc.site/compile/const.js`-dən idxal olunur:

- Rəqəmsal xəta kodları: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Rejim sabitləri: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`
