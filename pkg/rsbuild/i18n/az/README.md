# @webc.site/rsbuild

WebC üçün [Rsbuild](https://rsbuild.dev/) kompilyasiya plagini, stil yoxlayıcısı və ümumi başlanğıc kodu yaradıcısı.

Stylus kompilyasiyasının və komponentlər arası stil məhdudiyyətlərinin yoxlanmasını üzənlər, `$i18n` makrolarını komponent/demonstrasiya sərhədlərinə uyğun yenidən yazır, inkişaf mərhələsində tələb üzrə dil paketləri və SSE isti yeniləmə interfeysi təqdim edir, həmçinin işləmə zamanı yol xəritəsi və başlanğıc kodu yaradır.

## İstifadə

Demo [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) faylından:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// WebC Stylus və $i18n kompilyasiya plaginləri ilə konfiqurasiya yaradır
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Komponent stil qaydalarını yoxlama (_.styl-də komponentlərarası @import qadağandır)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## İnterfeys

### rsbuildConf

`rsbuildConf(opts)` tam Rsbuild konfiqurasiya obyektini yaradır:

- Ümumi seçimlər: `cwd`, `entry`, `out_dir` (varsayılan `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Çıxış və səhifə seçimləri: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`, hadisə axını yolu `I18N_WATCH_PATH` (`'/_i18n_watch'`), eləcə də köməkçi funksiyalar `compDirFind`, `devLangLoad` varsayılan giriş nöqtəsindən ixrac olunur:

- `.styl` çevrilməzdən əvvəl `stylCheck` icra olunur
- `$i18n` ehtiva edən `.js` modulları çevrilərkən, yuxarıya doğru ən yaxın `i18n/<from_lang>/_.nt` faylı tapılır (və `demo/` kataloqu sərhədində avtomatik kəsilir ki, demonstrasiya faylları komponentin əsas terminlərindən səhv istifadə etməsin)
- İstehsal rejimində əsas paketin terminləri `manifest` vasitəsilə `i18nReg`-ə kompilyasiya olunur, demonstrasiya paketinin terminləri isə `demo_manifest` vasitəsilə `i18nComp`-ə kompilyasiya olunur; inkişaf serveri daxili olaraq `/_i18n/<comp_key>/<lang>.js` tələb üzrə kompilyasiya interfeysini və `.nt` fayllarının izləməsi üçün SSE push xidmətini təmin edir

### boot və runtimeMapBuild

`@webc.site/rsbuild/boot.js` modulundan idxal olunur:

- `runtimeMapBuild()`：`@webc.site/i18n` və daxili CSS enjeksiya alətinin real yollarını təhlil edir, eyni zamanda Rsbuild üçün `alias` və `dl` quruluşu üçün `dl_map` qaytarır
- `i18nBootCode(opts)`: ortaq `langConf` və `/_i18n_watch` inkişaf izləməsi üçün başlanğıc kodu yaradır

### stylCheck və stylCompile

`@webc.site/rsbuild/stylCheck.js`-dən import olunur:

- `stylCheck(code, file_path)`: Bütün `/_.styl` ilə bitən fayllarda `@import` qaydalarının olub-olmadığını yoxlayır; komponentlərarası istinad aşkarlandıqda strukturlaşdırılmış xəta atır və `_.js`-də import etməyi təklif edir
- `stylCompile(code, file_path, compress = false)`: Əvvəl `stylCheck` icra olunur, sonra [Stylus](https://stylus-lang.com/) ilə saf CSS ədədiyyatına kompilyasiya edilir
