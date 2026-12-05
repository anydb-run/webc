# @webc.site/rsbuild

ແຖບພລັກ-ອິນ [Rsbuild](https://rsbuild.dev/) ແລະ ມິດຕີແວນເຊີເວີພັດທະນາ ສຳລັບການກຳ່ອນທາງ Web ແລະ [Lynx](https://lynxjs.org/) ທັງສອງດ້ານໃຫ້ເປັນເອກະພາບກັນ.

ເປັນຜູ້ຮັບຜິດຊອບໃນການຕິດຕັ້ງການ compile Stylus ແລະ ການກວດສອບຜົງຮົບແບບຂ້າມໂຄມໂພເນັນ, ການຂຽນໃໝ່ແບບໄຮໂມ້ `$i18n`, ການໃຫ້ຕຳແໜ່ງຕໍ່ຕ້ານ request ແບບພາກພາສາ ແລະ ການໂຫຼດຮ້ອນເມື່ອໄຟລ໌ປ່ຽນແປໃນໄລຍະພັດທະນາ, ພ້ອມທັງຕຳແໜ່ງຕໍ່ຕ້ານ index ຊັບສ່ວນຂອງເວັບໄຊສະແດງໂຄມໂພເນັນ.

## ການໃຊ້

ຕົວຢ່າງຈາກ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// ສ້າງການຕັ້ງຄ່າ Web Rsbuild ທີ່ມີມິດຕີແວນພັດທະນາສະແດງໄຊ
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // ສ້າງການຕັ້ງຄ່າ Lynx Rsbuild ທີ່ມີຊ່ອງທາງ SSE reload
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// ກວດສອບຫຼັກການແບບໃຊ້ຂອງໂຄມໂພເນັນ (ຫ້າມ @import ຂ້າມໂຄມໂພເນັນໃນ _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## ເກນຕີ

### rsbuildConf

`await rsbuildConf(opts)` ສ້າງວັດຖຸການຕັ້ງຄ່າ Rsbuild ຄົບຖ້ວນ:

- ລຸ່ມຕົວເລືອກທົ່ວໄປ: `cwd`, `target` (`'web'` ຫຼື `'lynx'`), `entry`, `out_dir` (ກຳນົດໄວ້ `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- ລຸ່ມຕົວເລືອກສະເພາະ Web: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- ເມື່ອເລືອກ `target: 'lynx'` ຈະໂຫຼດ [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin), ຕັ້ງຄ່າກຳ່ອນ `@webc.site/web`, `clip.js` ແລະ `scroll.js` ໃຫ້ໂຕ້ໄປຫາການປະຕິບັດຂອງ [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) ທີ່ກ່ຽວຂ້ອງ ແລະ ຕັ້ງຄ່າລະບົບແບ່ງ package all-in-one

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` ແລະ ຂ້າງທາງ event stream ທີ່ກຳນົດໄວ້ `I18N_WATCH_PATH` (`'/_i18n_watch'`) ຖືກ export ຈາກປະຕູ default:

- ກ່ອນປ່ຽນ `.styl` ໃຫ້ເຮັດ `stylCheck` ກ່ອນ
- ເມື່ອ transform ເຄື່ອງໝາຍ `.js` ທີ່ມີ `$i18n`, ລຶ່ງເພື່ອຫາ `i18n/<from_lang>/_.nt` ຂອງໂຄມໂພເນັນ ແລະ ຕື່ອນໃຊ້ `i18nTransform`
- ເຊີເວີພັດທະນາມີຕຳແໜ່ງຕໍ່ຕ້ານ compile ຕາມຄວາມຕ້ອງການ `/_i18n/<comp_key>/<lang>.js` ແລະ ການສັງເກດໄຟລ໌ `.nt` ທີ່ມີການສົ່ງ push ຜ່ານ SSE

### stylCheck ແລະ stylCompile

ນຳຊາຈາກ `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: ກວດສອບວ່າ ຄື້ມໄຟລ໌ທີ່ມີສິ້ນໜ້າດ້ວຍ `/_.styl` ມີ `@import` ຫຼືບໍ່, ເມື່ອພົບການນຳໃຊ້ຂ້າມໂຄມໂພເນັນ ຈະ throw error ທີ່ມີໂຄງສ້າງ ແລະ ເຕືອນໃຫ້ນຳໃຊ້ໃນ `_.js`
- `stylCompile(code, file_path, compress = false)`: ເລີ່ມຈາກ exec `stylCheck`, ຈາກນັ້ນໃຊ້ [Stylus](https://stylus-lang.com/) compile ເປັນ string CSS ຄື້ມ

### pluginLynxReload ແລະ lanIpFind

ນຳຊາຈາກ `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: ນຳລຶ່ງ `RELOAD_PATH` (`'/_webc_reload'`) SSE endpoint, ຕັ້ງແຕ່ Lynx compile ຕາມຄວາມຕ້ອງການແລ້ວ ຈະສົ່ງ push `data: reload` ໄປຫາ client ເຈົ້າໜ້າທີ່
- `lanIpFind()`: ກັບຄື້ມ IPv4 ຫລັງທັງສ່ວນຮັບຂອງ LAN ທີ່ບໍ່ແມ່ນ loopback, ໃຊ້ສຳລັບ mobile scan ຫຼື input debug ເພີ່ມເພີ່ມ

### ອະສາສະເໜີ ແລະ ແຖບພລັກສະແດງໄຊ

ນຳຊາຈາກ `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: ໃນໂໝດພັດທະນາສະແດງໄຊ ຈະ intercept `/ls/<lang>.json` ແລະ `/doc/<Comp>/<lang>.md` ກັບຄື້ມສ່ວນລາຍການໂຄມໂພເນັນ ແລະ ແປນເອກະສານ
- ສ່ວນ export ຄື້ມ: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
