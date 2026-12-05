# @webc.site/i18n

ລະບົບຄຸມສະຖານະ runtime ແບບເຊັ່ນນຶ້ງ ແລະ ຕົວໂຫຼດຕາມຄວາມຕ້ອງການ ສຳລັບຫຼາຍພາສາ ທີ່ເຊື່ອມໂຍງລະຫວ່າງ Web ແລະ [Lynx](https://lynxjs.org/).

ຜ່ານ `globalThis[Symbol.for('webc:i18n')]` ເຊື່ອມ bus ສະຖານະ real-time ທີ່ແບ່ງປັນ, ໃຫ້ແນ່ໃຈວ່າ component import online ຫຼາຍຕົ້ນ ຫຼື instance ທີ່ເຫຼືອ loading ໃນ tab ປັດຈຸບັນສາມາດປ່ຽນພາສາຮ່ວມກັນໄດ້ real-time, ແລະ ສາມາດ sync ໄປສູ່ tab ອື່ນໃນ same-origin ດ້ວຍ `BroadcastChannel`.

## ການນຳໃຊ້

ເດໂມຈາກ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

```js
import {
  LANG,
  i18nReg,
  i18nReset,
  langConf,
  langSet,
  onLang
} from '@webc.site/i18n'

const PACKS = {
    zh: [['ຕ້ອຍໃຈໃຫ້ນຳໃຊ້', ['ສະບາຍດີ,', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// ຕັ້ງຄັງພາສາທີ່ຮອງຮັບ, ພາສາຕົ້ນສະບັບ ແລະ ຕົວໂຫຼດ language pack ແບບ asyn
langConf({
  lang_li: ['zh', 'en'],
  lang: 'zh',
  prod_load: async (code) => PACKS[code]
})

const unWatch = onLang((code) => console.log('lang:', code)),
  unComp = i18nReg(0, ([title, greet]) => {
    console.log(LANG, '->', title, '|', greet('WebC'))
  })

await tick()
// ຫຼັງປ່ຽນພາສາ ຈະ fetch language pack ທາງ target ອັດຕະໂນມັດ ແລະ ເຮັດ callback ຂອງ component ທີ່ active ໃໝ່ອີກ
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## interface

### ຕົວປ່ຽນສະຖານະ

- `LANG`: ຕົວປ່ຽນແບບອ່ານໄດ້ຢ່າງດຽວ ທີ່ export ແປ້ນພາສາທີ່ກຳລັງໃຊ້ຢູ່
- `LANG_LI`: ຕົວປ່ຽນແບບອ່ານໄດ້ຢ່າງດຽວ ທີ່ export ຕາບວດພາສາທັງໝົດທີ່ມີໃຊ້ໄດ້ໃນ config

### langConf

`langConf(opts)` ເລີ່ມຕົ້ນ ຫຼື ແກ້ໄຂ config ຂອງ runtime, ຮັບ object config ທີ່ມີລາຍຊື່:

- `lang_li`: array ຂອງແປ້ນພາສາທີ່ມີໃຊ້
- `lang`: ພາສາຕົ້ນສະບັບທີ່ກຳນົດໄວ້ຢ່າງແນ່ນອນ; ຖ້າບໍ່ໃສ່ ຈະອ່ານ `localStorage.L`, `lang_li[0]` ຕາມລຳດັບ ຫຼື ຄືນຫັບໄປ `'zh'`
- `from_lang`: ແປ້ນພາສາ source ທີ່ໃຊ້ເປັນ fallback
- `lang_map`: object ທີ່ mapping ຈາກແປ້ນພາສາໄປສູ່ທີ່ຢູ່ຂອງ language pack ແບບ production
- `base`: ຕົ້ນສ່ວນຂອງ path ສຳພັດຂອງ production pack, ໂດຍດຽວ `'/'`
- `dev_base`: ຕົ້ນສ່ວນຂອງ path ທີ່ໃຊ້ fetch ຕາມ component ໃນໂໝດ dev, ໂດຍດຽວ `'/_i18n/'`
- `prod_load` / `dev_load`: ຕົວໂຫຼດ asyn ທີ່ສ້າງເອງ, ເໝາະສຳລັບ bridge ລະຫວ່າງ thread ຫຼື ການທົດສອບ memory

### langSet

`langSet(code)` ປ່ຽນພາສາປັດຈຸບັນ, ແກ້ໄຂ local storage ແລະ sync ໄປສູ່ tab ອື່ນໃນ same-origin ດ້ວຍ `BroadcastChannel('webc:lang')`, ຈາກນັ້ນແຈ້ງຜູ້ subscribe ທັງໝົດ.

### onLang

`onLang(fn)` ເພີດເພີນ callback ຂອງການປ່ຽນພາສາທັງລະບົບ; ຖ້າ `LANG` ຖືກ initialize ແລ້ວ ຈະຈັດຕັ້ງຄັ້ງໜຶ່ງທັນທີ, ແລະ ຕ້ອງກັບ unbind function.

### $i18n

ຕຳແໜ່ງ marker ເວລາ compile. ຖ້າບໍ່ໄດ້ຖືກ rewrite ໂດຍ [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) ແລະ ໂທງໂດຍກົງເວລາ runtime ຈະ throw exception.

### interface runtime ຂອງຜົນສິດທີ່ compile

ຟັງຊັນຕາມຕາບວດຕໍ່ໄປນີ້ຖືກ auto-generate ໂດຍ compile plugin ຫຼື bundler ຂອງ component ແບບ independent:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`: ການ bind on-demand loading ທີ່ເອກະພາບເອງ ສຳລັບ component ທີ່ export independent ແລະ online URL; ເມື່ອບໍ່ໄດ້ໂທງ `langConf` ໂດຍກົງ ຈະ match ພາສາຕົ້ນສະບັບຈາກ `localStorage.L`, `navigator.language` ແລະ `from_lang` ຕາມລຳດັບ, ໂຫຼດ ແລະ cache language pack ດ້ວຍ `new URL(base_rel + lang + '.js', meta_url)`
- `i18nReg(comp_id, apply)`: ໂໝດ production ທັງ pack ການ bind component ID, ຫຼັງຈາກ fetch pack ທັງໝົດ ຈະໂທງ `apply` ດ້ວຍ `bundle_li[comp_id]`, ມີ sequence ຂອງ request ຕ້ານກັບການ overwrite ທີ່ບໍ່ຖືກລຳດັບໃນເວລາ concurrent
- `i18nDev(comp_key, apply)`: ໂໝດ dev ໂຫຼດຄຳແປຂອງ component ເດັດດຽວຕາມ `comp_key`, ແລະ ເພີດເພີນ hook ຂອງການ refresh ຕົວເລກ version
- `i18nDevDrop(comp_key)`: ໃນໂໝດ dev ເພີ່ມຕົວເລກ version ຂອງ component ອັດຕະໂນມັດ, ລ້າງ cache ຂອງ component ນັ້ນ ແລະ ໂຫຼດຄຳແປປັດຈຸບັນໃໝ່ທັນທີ
- `devUrl(comp_key, code)`: ຄິດໄລ່ URL ຂອງ request dev pack ທີ່ມີ parameter ຕັກເຫັນ cache `?v=`
- `i18nApply(code, bundle_li)`: ຫຼັງຈາກ thread ໆຳມະຫາຂອງ Lynx ຮັບຂໍ້ມູນຈາກ background, ເຊີນສູ່ production cache ແລະ ຕັ້ງພາສາ
- `i18nReset()`: ຕັ້ງ cache ຂອງ runtime ໃໝ່, ແປ້ນ `BroadcastChannel` ແລະ ລ້າງສະຖານະການ subscribe ແລະ config, ເພື່ອໃຊ້ແຍກກັນໃນ unit test

### tplBind

ນຳເຂົ້າຈາກ `@webc.site/i18n/tpl.js`:

- `tplBind(entry_li)`: ເຊື່ອມ array ຂອງ fragments ແບບ compact ຂອງ Lynx (ຕົວເລກປົກກະຕິແປໃຈເປັນ index ຂອງການແກນຕຳແໜ່ງ parameter ໂດຍກົງ, array ຄ່າດຽວ `[idx]` ແປໃຈເປັນ HTML escaped interpolation) ເປັນ string ທີ່ສາມາດໂທງໄດ້ ຫຼື closure function.
