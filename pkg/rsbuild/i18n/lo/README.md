# @webc.site/rsbuild

ແພລັກອິນການແກ້ໄຂ [Rsbuild](https://rsbuild.dev/) ສຳລັບ webc, ໂຕກວດສອບສະໄຕລ໌ ແລະ ໂຕສ້າງໂຄດເລີ່ມຕົ້ນສາກົນ.

ຮັບຜິດຊອບຕິດຕັ້ງການແກ້ໄຂ Stylus ແລະ ການກວດສອບຂໍ້ຈຳກັດສະໄຕລ໌ຂ້າມສ່ວນປະກອບ, ປ່ຽນແປງໂມໂຄ `$i18n` ຕາມຂອບເຂດສ່ວນປະກອບ/ການສະແດງຕົວຢ່າງ, ສະໜອງຊຸດພາສາຕາມຄວາມຕ້ອງການໃນຊ່ວງພັດທະນາ ແລະ ອິນເຕີເຟດການອັບເດດແບບຮ້ອນ SSE, ພ້ອມທັງສ້າງການຈັບຄູ່ເສັ້ນທາງໃນຊ່ວງເຮັດວຽກ ແລະ ໂຄດເລີ່ມຕົ້ນ.

## ການໃຊ້

ຕົວຢ່າງຈາກ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// ສ້າງການຕັ້ງຄ່າທີ່ມີແພລັກອິນການແກ້ໄຂ WebC Stylus ແລະ $i18n
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// ກວດສອບຫຼັກການແບບໃຊ້ຂອງໂຄມໂພເນັນ (ຫ້າມ @import ຂ້າມໂຄມໂພເນັນໃນ _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## ເກນຕີ

### rsbuildConf

`rsbuildConf(opts = {})` ສ້າງວັດຊຸການຕັ້ງຄ່າ Rsbuild ທັງໝົດ:

- `cwd`：ໂອນທະນາຄານຫຼັກຂອງໂຄງການ, ໂດຍເລີ່ມຕົ້ນເປັນ `process.cwd()`.
- `entry`：ວັດຊຸຈຸດເຂົ້າຂອງ Rsbuild, ເຊັ່ນ `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`：ໂອນທະນາຄານອອກ, ເປັນໄປຕໍ່ `cwd`, ໂດຍເລີ່ມຕົ້ນເປັນ `'dist'`.
- `html_template`：ເສັ້ນທາງໂມເດມເພຈ, ຕິດຕາມພຽງເມື່ອບໍ່ໄດ້ປິດ plugin HTML.
- `asset_prefix`：ພາກສ່ວນທ້າຍຂອງທີ່ຢູ່ສະຫຼຸບ, ຫາກບໍ່ມີຈະໃຊ້ຄ່າເລີ່ມຕົ້ນຂອງ Rsbuild.
- `clean_dist`：ຫາກລ້າງໂອນທະນາຄານອອກກ່ອນ build ຫຼືບໍ່, ໂດຍເລີ່ມຕົ້ນເປີດໃນໂໝດຜະລິດ.
- `flat_hash`：ເມື່ອຕັ້ງເປັນ `true` ຈະແຈກກະຈາຍສະຫຼຸບລົງໂອນທະນາຄານຫຼັກອອກ, ໃຊ້ hash ເນື້ອໃນ 12 ຕົວ ແລະ ພາກສ່ວນຫຼັງຕາມທີ່ `flat_ext_li` ຊີ້ແຈ້ງ. ການເບິ່ງສະແດງສົດ ແລະ ການ build ເວັບໄຊ ໃຊ້ໂໝດນີ້.
- `single_bundle`：ເມື່ອຕັ້ງເປັນ `true` ຈະປິດ code block async, ສັງເຄາະ style ພາຍໃນ ແລະ ປ່ຽນຮູບພາບໄປເປັນ Data URL, ສ້າງກ້ອນ offline ດຽວ.
- `imports`：mapping dependency ນອກ, ຕົວຄຳແມ່ນຊື່ໂມດູວ່າ ຫຼື ພາກສ່ວນທ້າຍທີ່ມີ `/` ຕົວສຸດທ້າຍ, ການນຳເຂົ້າທີ່ກົງກັນຈະຖືກກັກຮັກໄວ້ເປັນການນຳເຂົ້າ ESM ຕາມທຳມະຊາດ.
- `flat_ext_li`：ສະຖານ suffix ໃນໂໝດ `flat_hash` ເປັນ `[js, css, font, svg, png]`, ໂດຍເລີ່ມຕົ້ນ `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`：ພາສາຫຼັກ, ໂດຍເລີ່ມຕົ້ນ `zh`.
- `is_prod`：ຫາກເປີດໂໝດຜະລິດ, ໂດຍເລີ່ມຕົ້ນ `false`. ເມື່ອເປີດຈະຕັ້ງ `mode: 'production'` ແລະ ສົ່ງໃຫ້ plugin.
- `manifest` ແລະ `demo_manifest`：ຄັ້ງລາຍການ package ພາສາໃນໂໝດຜະລິດ, ສຳເລັດສຳລັບການສ້າງ `i18nReg` ແລະ `i18nDemo`.
- `define`：ຕາຕະລາງປ່ຽນຄ່າຄົງທີ່ໃນຊ່ວງ compile.
- `disable_html`：ເມື່ອຕັ້ງເປັນ `true` ຈະປິດ plugin HTML.
- `emit_manifest`：ເມື່ອຕັ້ງເປັນ `true` ຈະສ້າງໄຟລ໌ manifest ຂອງ Rsbuild.
- `onI18n`：callback ເມື່ອ dictionary ແປັດທິນ `onI18n(comp_key)`, ຫາກບໍ່ມີຈະ broadcast refresh ຜ່ານ SSE.
- `extra_plugins`：ລາຍການ plugin Rsbuild ທີ່ເພີ່ມເຂົ້າຫຼັງ plugin WebC.
- `extra_alias`：alias ທາງທີ່ເພີ່ມຫຼັງ runtime alias, ສາມາດ override mapping ພາຍໃນໄດ້.

ການຕັ້ງຄ່າຕັ້ງໄວ້ໃຊ້ environment `web` ຕະຫຼອດ, ເວລາ watch ຈະຕັດອອກ `.git`, `node_modules` ແລະ ໂອນທະນາຄານ `i18n` ທຸກລະດັບ.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` ຖືກ export ຈາກ entry ເລີ່ມຕົ້ນ, ຕົວຄຳທັງໝົດສາມາດຫຼີກລ່ຽງໄດ້, `cwd` ເລີ່ມຕົ້ນເປັນ `process.cwd()`, `from_lang` ເລີ່ມຕົ້ນເປັນ `zh`, `is_prod` ເລີ່ມຕົ້ນເປັນ `false`, ຄັ້ງລາຍການເລີ່ມຕົ້ນເປັນວັດຊຸຫວ່າງ.

ພາກສ່ວນທ້າຍຂອງ request dev `DEV_I18N_PREFIX` ແລະ ເສັ້ນທາງ event stream `I18N_WATCH_PATH` ຖືກ export ຈາກ `@webc.site/rsbuild/const.js`, ເປັນ `/_i18n/` ແລະ `/_i18n_watch` ຕາມລຳດັບ. ວິທີການຂອງ plugin ລວມມີ:

- ກ່ອນ convert `.styl` ໃຫ້ run `stylCheck` ກ່ອນ, ຈາກນັ້ນ compile ຜ່ານ `@1-/stylus`.
- Compile template `.pug` ເປັນໂມດູວ່າ update DOM ຕາມຂ້າງ browser.
- ຜ່ານ `i18nFile` ຂອງ `@webc.site/compile` ເພື່ອ convert ໂມດູວ່ານຳເຂົ້າ macro `$i18n`, ຈັດຫາໄຟລ໌ `i18n/<from_lang>/_.nt` ໃກທີ່ສຸດ, ແລະ ປັດໂດດຕົນເອງຢູ່ຮອບ `demo/` ເພື່ອກ້າວຫຼຸດບັນຖິດການໃຊ້ຄຳຂອງ component ທີ່ຜິດປົກກະຕິໃນໂຕະແດງສະເດັດ.
- ໃນໂໝດຜະລິດ, ຄຳຂອງກ້ອນຫຼັກຈະດາຍທາງ `manifest` compile ເປັນ `i18nReg`, ກ້ອນສະແດງຈະດາຍທາງ `demo_manifest` compile ເປັນ `i18nDemo`.
- Dev server ໃຫ້ interface compile ຕາມຄວາມຕ້ອງການ `/_i18n/<comp_key>/<lang>.js` ແລະ SSE push ທາງ `/_i18n_watch`. ຫຼັງຈາກ watch ໄຟລ໌ `.nt` ປ່ຽນ, ໂຮມ `onI18n(comp_key)`, ຫາກບໍ່ມີຈະ broadcast ໄປໃຫ້ SSE client.

### boot ແລະ runtimeMapBuild

ນຳເຂົ້າຈາກ `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`：parse ເສັ້ນທາງສັງຄັ້ງຂອງ `@webc.site/rsbuild/css.js` ແລະ `@webc.site/pugc/rt.js`, ກັບຄືນ `{ alias, dl_map }`. `alias` ໃຫ້ Rsbuild ຮຽກໃຊ້ import ໃນ runtime, `dl_map` ທັງຊື່ໂມດູວ່າໄປເປັນ `[ຊື່ໄຟລ໌ download, ເສັ້ນທາງສັງຄັ້ງ]`.
- `i18nBootCode(opts)`：ສ້າງ string ຂອງ code ເລີ່ມຕົ້ນພາສາ. `opts` ສະໜັບສະໜູນຕົວຄຳດັ່ງນີ້:
  - `ui_root`：ໂອນທະນາຄານ component, ໃຊ້ສຳລັບຈັດຫາ `ui/$i18n/_.js`.
  - `lang_li`：ສະຖານພາສາທີ່ໃຊ້ໄດ້.
  - `from_lang`：ພາສາຫຼັກ, ໂດຍເລີ່ມຕົ້ນເປັນ string ຫວ່າງ.
  - `lang_expr`：string ຂອງ expression ທີ່ໃຊ້ເປັນພາສາເລີ່ມຕົ້ນ, ຫາກບໍ່ມີຈະດຶດຖ້ວນໃນ runtime.
  - `lang_hash_li`：ສະຖານ hash ຂອງ package ພາສາທັງໜ້າ, ເມື່ອສົ່ງເຂົ້າຈະສ້າງ `setPacks(lang_base, lang_hash_li)`.
  - `lang_base`：ພາກສ່ວນທ້າຍຂອງ package ພາສາ, ໂດຍເລີ່ມຕົ້ນ `'/'`.
  - `dev_watch`：ເມື່ອຕັ້ງເປັນ `true` ຈະ import `devWatch` ຈາກ `$i18n/dev.js` ແລະ ເຊື່ອມຕໍ່ event stream hot update.

### stylCheck ແລະ stylCompile

ນຳຊາຈາກ `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`：ວາງໜ້າໄຟລ໌ທັງໝົດທີ່ສິ້ນທ້າຍດ້ວຍ `/_.styl` ວ່າມີ rule `@import` ຫຼືບໍ່, ຫຼືກໍ່ຫັນຮັບຮູ້ແກ່ component ອື່ນຈະ throw ຂໍ້ຜິດປົກກະຕິ `[10, message]` ແລະ ແຈ້ງໃຫ້ import ໃນ `_.js`.
- `stylCompile(code, file_path)`：ເລີ່ມຈາກ run `stylCheck` ກ່ອນ, ຈາກນັ້ນ compile ຜ່ານ `@1-/stylus` ເປັນ string CSS ທີ່ຄວ້າ nested ຕາມທຳມະຊາດ. ເບິ່ງສະແດງ dev, build ເວັບໄຊ ແລະ ການແຈກກະຈາຍ component ໃຊ້ entrance ນີ້ຮ່ວມກັນ.

### ການລາກ style ແລະ event stream

- `css(txt, root = globalThis.document)`：ນຳເຂົ້າຈາກ `@webc.site/rsbuild/css.js`。ຖອນຂໍ້ຄວາມສະໄຕລ໌ລົງໃນເອກະສານ ຫຼື Shadow Root ທີ່ກຳນົດ, ກຳຈັດຂໍ້ຄວາມຊ້ຳຕາມກອງເກັບ, ສົ່ງຄືນ `CSSStyleSheet` ຫຼື ອົງປະກອບ `<style>` ທີ່ຖືກຖອນ, ແລະສົ່ງຄືນ `null` ໃນກໍລະນີຊ້ຳກັນ ຫຼື ບໍ່ຖືກຕ້ອງ。
- `cssLoad(url, doc = globalThis.document)`：ຖອນລິ້ງສະໄຕລ໌ທີ່ຊີ້ໄປຫາ `url` ລົງໃນເອກະສານ, ກຳຈັດລິ້ງຊ້ຳຕາມທີ່ຢູ່, ສົ່ງຄືນ ອົງປະກອບ `<link>` ຫຼື `null`。
- `sseHub()`：ນຳເຂົ້າຈາກ `@webc.site/rsbuild/sse.js`, ສົ່ງຄືນ `{ serve, broadcast, close }`。`serve(req, res)` ຈະຮັບການຕອບກັບຂອງ SSE, `broadcast(data = 'reload')` ສົ່ງຂໍ້ຄວາມໄປຫາລູກຄ້າທັງໝົດ, ແລະ `close()` ຈະ
