# @webc.site/compile

Frontend kompilyasiya dövrü alətlər kitabxanası, [oxc-parser](https://www.npmjs.com/package/oxc-parser) və [magic-string](https://www.npmjs.com/package/magic-string) əsasında qurulub.

Üç əsas kompilyasiya tapşırığını yerinə yetirir: komponent daxilində `$i18n` çağırışlarının yenidən yazılması, `.nt` tərcümə girişlərinin yoxlanıb sıx dil paketinə paketlənməsi və mənbə kodunun nisbi və üçüncü tərəf paket asılılıqlarının skanlanması.

## İstifadə

Nümunə [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js)-dən:

```js
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nTransform } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/deps.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

const SRC =
  "import { $i18n } from '@webc.site/i18n'\n" +
  "import { $txt } from '@webc.site/web'\n" +
  "import helper from './helper.js'\n\n" +
  'export default (el, name) =>\n' +
  '  $i18n((hello) => {\n' +
  '    $txt(el, hello(name) + helper())\n' +
  '  })\n'

// $i18n geri çağırma funksiyalarını istehsal rejimində massiv indeksinə çatmağa çevirir və source map yaradır
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Mənbə kodunun nisbi modul yollarını və üçüncü tərəf npm paket adlarını çıxarır
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Web ESM və Lynx JSON dil paketlərini yoxlayıb ayrı-ayrılıqla qurur
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Salam, $[name]\n'
  )
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/en/_.nt'),
    'hello: Hello, $[name]\n'
  )

  await checkNt({ dir_li: ['ui'], cwd: work_dir, from_lang: 'zh' })
  const web_res = await compileNt({
      dir_li: ['ui'],
      cwd: work_dir,
      from_lang: 'zh',
      target: 'web'
    }),
    lynx_res = await compileNt({
      dir_li: ['ui'],
      cwd: work_dir,
      from_lang: 'zh',
      target: 'lynx'
    })

  console.log(
    'web assets:',
    web_res.asset_li.map((a) => a.filename)
  )
  console.log(
    'lynx assets:',
    lynx_res.asset_li.map((a) => a.filename)
  )
} finally {
  rmSync(work_dir, { recursive: true, force: true })
}
```

## İnterfeys

### i18nTransform

`@webc.site/compile` default girişindən ixrac olunur, imza `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- `@webc.site/i18n`-dən gələn `$i18n` idxalı və çağırışlarını `i18nReg` (istehsal rejimi) və ya `i18nDev` (təkmilləşdirmə rejimi) ilə əvəz edir
- Geri çağırma funksiyasının ox funksiyası olması və forma parametrlərinin hamısının saf identifikator olması yoxlanılır; əhatə zəncirində qorunmamış parametrlərin istinadları təhlükəsiz şəkildə yenidən yazılır (obyekt qısa xassə genişləndirməsi dəstəklənir, məs. `{ hello }` -> `{ hello: _l[0] }`)
- `{ code, map, changed }` qaytarır; `$i18n` iştirak etmirsə, olduğu kimi `changed: false` qaytarır

### Müstəqil komponent paketləmə çevirməsi

Həmçinin `@webc.site/compile` default girişindən ixrac olunur:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: `$i18n(...)`-ı müstəqil ESM iş zamanı çağırışı `i18nComp(import.meta.url, ...)` ilə yenidən yazır
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: birinci addım məhsundakı `cssLoad` və `../` nisbi idxalları nəşr kök qovuz quruluşuna yenidən yazır, sıxılmış CSS və unikallaşdırılmış `./svg/<hash>.js` istinadlarını daxiletdirir və `./i18n/<comp>/`-ə yönləndirmə edir

### Fəyl yolu alətləri

`@webc.site/compile/fs.js`-dən idxal olunur:

- `posNorm(path_str)`: yolu bərabərləşdirərək POSIX irəli məytili formata çevirir
- `realDir(path_str)`: simvolik bağlantıların həllindən sonra real qovuz yolunu normalizasiya edir
- `isDir(path_str)`: yolun mövcudluğunu və qovuz olub-olmadığını müəyyən edir

### compileNt

`@webc.site/compile/nt.js`-dən idxal olunur; təyin olunmuş qovuz altındakı `i18n/<dil>/_.nt` girişlərini skanlayır və [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) və [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) vasitəsilə dil paketinə kompilasiya edir:

- `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }` konfiqurasiyasını qəbul edir
- `target: 'web'` (əsas ixrac ESM massiv və ox funksiyası modulu çıxarır, lazım olduqda minimal HTML məşkləməni daxili daxildir) və `target: 'lynx'` (sıx JSON parça massivini çıxarır) dəstəklənir
- Təkmilləşdirmə rejimində `<comp_key>/<lang>.js` formatında tək komponent paketi çıxarır; istehsal rejimində bütün komponentləri dilə görə ümumiləşdirir və SHA-256-ın ilk 12 base64url yerini fəyl adı kimi istifadə edir, çatmayan girişlər avtomatik olaraq mənbə dilindən geri çevrilmə ilə doldurulur və `diag_li`-yə qeyd olunur
- `{ manifest, asset_li, diag_li }` qaytarır

### checkNt

`@webc.site/compile/nt.js`-dən idxal olunur; statik strukturu və sintaksis ön yoxlanışını həyata keçirir:

- `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }` konfiqurasiyasını qəbul edir
- Hər dil qovuzunda cəmi bir `_.nt` fəylinin mövcudluğu, açar adlarının identifikator normlarına uyğunluğu və qiymətlərin yalnız simvol zənciri və ya simvol zənciri massivləri olması icbari edilərək [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) dəyişən yuvalarının qanuniliyi yoxlanılır

### importScan

`@webc.site/compile/deps.js`-dən idxal olunur; `importScan(code, file_path = 'input.js')` statik `import` və literal dinamik `import()`-ı ayrışdırır:

- `{ rel_li, pkg_li }` qaytarır, avtomatik dublikatları silir və `node:` ilə `bun:` daxili protokolları filtrləyir; `webc add` üçün komponent asılılıqlarının rekuriv ayrışdırılması və paket adlarının toplanmasında istifadə olunur

### Xəta kodları və sabitlər

`@webc.site/compile/const.js`-dən idxal olunur:

- Rəqəmsal xəta kodları: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Rejim və hədəf sabitləri: `MODE_DEV`, `MODE_PROD`, `TARGET_WEB`, `TARGET_LYNX`, `IDENT_RE`
