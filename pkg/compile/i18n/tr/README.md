# @webc.site/compile

[oxc-parser](https://www.npmjs.com/package/oxc-parser) ve [magic-string](https://www.npmjs.com/package/magic-string) üzerine kurulu bir ön uç derleme zamanı araç kütüphanesi.

Üç temel derleme görevini gerçekleştirir: bileşen içi `$i18n` çağrılarını yeniden yazma, `.nt` çeviri girdilerini doğrulayıp sıkı dil paketlerine paketleme, kaynak kodun göreli ve üçüncü taraf paket bağımlılıklarını tarama.

## Kullanım

Örnek [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js) dosyasından alınmıştır:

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

// $i18n geri çağ
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Kaynak kodun göreli modül yolunu ve üçüncü parti npm paket adını çıkarır
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Doğrular ve Web ESM ile Lynx JSON dil paketlerini ayrı ayrı derler
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Merhaba, $[name]\n'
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

## Arayüz

### i18nTransform

`@webc.site/compile` varsayılan giriş noktasından dışa aktarılır, imza `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- `@webc.site/i18n`'den gelen `$i18n` içe aktarmalarını ve çağrılarını `i18nReg` (üretim modu) veya `i18nDev` (geliştirme modu) ile değiştirir
- Geri çağrımın ok fonksiyonu olduğunu ve tüm şekil parametrelerinin saf kimlik adı olduğunu doğrular; kapsam zinciri içinde gölgelemedilmemiş parametre referanslarını güvenle yeniden yazar (nesne kısaltılmış genişletme özniteliklerini destekler, örn. `{ hello }` -> `{ hello: _l[0] }`)
- `{ code, map, changed }` döndürür; `$i18n` içermediğinde `changed: false` olarak aynen döndürür

### Bağımsız bileşen paketleme dönüşümü

`@webc.site/compile` varsayılan giriş noktasından aynı şekilde dışa aktarılır:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: `$i18n(...)` çağrılarını bağımsız ESM çalışma zamanı çağrısı `i18nComp(import.meta.url, ...)` olarak yeniden yazar
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: Birinci adım çıktısındaki `cssLoad` ve `../` göreli içe aktarmalarını yayınlama kök dizin yapısına dönüştürür, sıkıştırılmış CSS ile yinelenmemiş `./svg/<hash>.js` referanslarını enjekte eder ve `./i18n/<comp>/` yolunu yeniden yönlendirir

### Dosya yolu araçları

`@webc.site/compile/fs.js` modülünden içe aktarılır:

- `posNorm(path_str)`: POSIX düz eğik çizgili yola birleştirir
- `realDir(path_str)`: Sembolik bağlantı çözümlemesinden sonraki gerçek dizin yolunu normalize eder
- `isDir(path_str)`: Yolun mevcut olup olmadığını ve dizin olup olmadığını kontrol eder

### compileNt

`@webc.site/compile/nt.js` modülünden içe aktarılır, belirtilen dizin altındaki `i18n/<dil>/_.nt` sözcüklerini tarar ve [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) ile [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) kullanarak dil paketleri olarak derler:

- `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }` yapılandırmasını kabul eder
- `target: 'web'` (varsayılan dışa aktarma ESM dizi ve ok fonksiyon modülü üretir, gerektikçe minimalist HTML kaçışını dahile eder) ve `target: 'lynx'` (kompakt JSON parça dizisi üretir) desteklenir
- Geliştirme durumunda `<comp_key>/<lang>.js` biçiminde tek bileşen paketi üretir; üretim durumunda tüm bileşenleri dil bazında toplar ve dosya adı olarak SHA-256'nın ilk 12 base64url karakterini kullanır, eksik sözcükler otomatik olarak kaynak dilden düşmeyle doldurulur ve `diag_li`'ye kaydedilir
- `{ manifest, asset_li, diag_li }` döndürür

### checkNt

`@webc.site/compile/nt.js` modülünden içe aktarılır, statik yapı ve sözdizimi ön kontrolünü yürütür:

- `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }` yapılandırmasını kabul eder
- Her dil dizini içinde en fazla tek bir `_.nt` dosyası olduğunu, anahtar adlarının kimlik adı normlarına uygun olduğunu ve değerlerin yalnızca dize veya dize dizisi olduğunu zorlar; [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) değişken yuvası geçerliliğini doğrular

### importScan

`@webc.site/compile/deps.js` modülünden içe aktarılır, `importScan(code, file_path = 'input.js')` statik `import` ve sözdizimsel dinamik `import()` ifadelerini çözümler:

- `{ rel_li, pkg_li }` döndürür, otomatik olarak yinelenenleri kaldırır ve `node:` ile `bun:` yerleşik protokollerini filtreler; `webc add` için bileşen bağımlılıklarının özyinelemeli çözümlemesi ve paket adlarının toplanmasında kullanılır

### Hata kodları ve sabitler

`@webc.site/compile/const.js` modülünden içe aktarılır:

- Sayısal hata kodları: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Mod ve hedef sabitleri: `MODE_DEV`, `MODE_PROD`, `TARGET_WEB`, `TARGET_LYNX`, `IDENT_RE`
