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

`rsbuildConf(opts)` ສ້າງອັບເຈັກການຕັ້ງຄ່າ Rsbuild ທີ່ຄົບຖ້ວນ:

- ຕົວເລືອກທົ່ວໄປ: `cwd`, `entry`, `out_dir` (ຄ່າເລີ່ມຕົ້ນ `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- ຕົວເລືອກດ້ານຜົນລັບ ແລະ ໜ້າເວັບ: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` ພ້ອມທັງເສັ້ນທາງໄຟລ໌ເຫດການ `I18N_WATCH_PATH`（`'/_i18n_watch'`）ແລະ ຟັງຊັນຊ່ວຍ `compDirFind`, `devLangLoad` ຖືກສົ່ງອອກຈາກຈຸດເຂົ້າເລີ່ມຕົ້ນໂດຍຄ່າເລີ່ມຕົ້ນ:

- ກ່ອນປ່ຽນ `.styl` ໃຫ້ເຮັດ `stylCheck` ກ່ອນ
- ເມື່ອປ່ຽນແປງໂມດູນ `.js` ທີ່ມີ `$i18n`, ຈະຊອກຫາໄປທາງເທິງເພື່ອຫາ `i18n/<from_lang>/_.nt` ທີ່ຢູ່ໃກ້ທີ່ສຸດ (ແລະ ຈະຕັດອັດຕະໂນມັດຢູ່ຂອບເຂດໂຟລເດີ `demo/`, ເພື່ອປ້ອງກັນບໍ່ໃຫ້ໄຟລ໌ສະແດງຕົວຢ່າງນຳໃຊ້ຄຳສັບຂອງສ່ວນປະກອບຕົວຈິງຜິດພາດ)
- ໃນໂໝດຜະລິດ, ຄຳສັບຂອງໂປແກຣມຫຼັກຈະຖືກແກ້ໄຂໄປເປັນ `i18nReg` ຜ່ານ `manifest`, ສ່ວນໂປແກຣມສະແດງຕົວຢ່າງຈະຖືກແກ້ໄຂໄປເປັນ `i18nComp` ຜ່ານ `demo_manifest`; ເຊີບເວີພັດທະນາມີອິນເຕີເຟດການແກ້ໄຂຕາມຄວາມຕ້ອງການ `/_i18n/<comp_key>/<lang>.js` ແລະ ການສົ່ງ SSE ຕິດຕາມໄຟລ໌ `.nt` ໃນຕົວ

### boot ແລະ runtimeMapBuild

ນຳເຂົ້າຈາກ `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`：ວິເຄາະເສັ້ນທາງແທ້ຈິງຂອງ `@webc.site/i18n` ແລະ ໂຕຝັງ CSS ໃນຕົວ, ຈາກນັ້ນສົ່ງຄືນ `alias` ຂອງ Rsbuild ແລະ `dl_map` ສຳລັບການສ້າງ `dl` ໃນເວລາດຽວກັນ
- `i18nBootCode(opts)`: ສ້າງ `langConf` ສຳລັບແບບແຊຣ ແລະ ໂຄດເລີ່ມຕົ້ນສຳລັບການຕິດຕາມໃນຊ່ວງພັດທະນາ `/_i18n_watch`

### stylCheck ແລະ stylCompile

ນຳຊາຈາກ `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: ກວດສອບວ່າ ຄື້ມໄຟລ໌ທີ່ມີສິ້ນໜ້າດ້ວຍ `/_.styl` ມີ `@import` ຫຼືບໍ່, ເມື່ອພົບການນຳໃຊ້ຂ້າມໂຄມໂພເນັນ ຈະ throw error ທີ່ມີໂຄງສ້າງ ແລະ ເຕືອນໃຫ້ນຳໃຊ້ໃນ `_.js`
- `stylCompile(code, file_path, compress = false)`: ເລີ່ມຈາກ exec `stylCheck`, ຈາກນັ້ນໃຊ້ [Stylus](https://stylus-lang.com/) compile ເປັນ string CSS ຄື້ມ
