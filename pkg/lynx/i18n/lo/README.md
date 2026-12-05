# @webc.site/lynx

ໂຕຫໍ່ຫຸ້ມ Element PAPI ໃນລະດັບພື້ນຖານ ແລະ ຫ້ອງປຶກສາການເຊື່ອມຕໍ່ຫຼາຍພາສາແບບສອງໄຖຂອງ [Lynx](https://lynxjs.org/) ໂດຍບໍ່ມີ React.

ສະໜອງໂປຣເມຕິບຂອງໂນດທີ່ມີການເຊັນເຊີດຽວກັນກັບ [@webc.site/web](https://www.npmjs.com/package/@webc.site/web), ເຮັດໃຫ້ສາມາດແກ້ໄຂສ່ວນປະກອບດຽວກັນໄດ້ໂດຍກົງເປັນ `main.lynx.bundle` ໂດຍບໍ່ຈຳເປັນຕ້ອງໃຊ້ຊັ້ນການດຳເນີນງານຂອງเฟรมワーク.

## ການໃຊ້ງານ

ຕົວຢ່າງສະແດງຜົນມາຈາກ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

```js
import {
  $add,
  $b,
  $cls,
  $div,
  $on,
  $txt,
  eventDispatch
} from '@webc.site/lynx'
import { pageInit, renderFlagSet } from '@webc.site/lynx/page.js'

// ເຊື່ອມຕໍ່ມຸມມອງຕົວນັບຂ້າມແພລັດຟອມໄປຍັງໂນດຮາກຂອງໜ້າ Lynx
const mount = (page) => {
  let count = 0
  const box = $div('Counter'),
    btn = $b('Btn'),
    label = $div('Label')

  $txt(btn, 'Add')
  $txt(label, 'Count: 0')
  $add(box, btn, label)
  $add(page, box)

  const unTap = $on(btn, 'tap', () => {
    ++count
    $cls(box, 'Counter Active')
    $txt(label, 'Count: ' + count)
  })

  return () => {
    unTap()
  }
}

export default mount
```

ເມື່ອເລີ່ມດຳເນີນງານໄຖຫຼັກ ແລະ ໄຖພື້ນຫຼັງ, ສາມາດເຊື່ອມຕໍ່ກັບ `mtsI18nBind`, `btsI18nBind` ແລະ `eventDispatch` ແຕ່ລະອັນເພື່ອສຳເລັດການແຕ້ມຮູບ ແລະ ດຶງຂໍ້ມູນຕາມຄວາມຕ້ອງການ:

```js
globalThis.__webcEvent = eventDispatch
```

## ສ່ວນຕໍ່ໂຕ

### ໂหนด ແລະ ພຣິມິທິບຂອງເຫດການ

ສົ່ງອອກຊຸດພາສາດັ້ງເດີມຈາກຈຸດເຂົ້າໂດຍປົກກະຕິ ເຊິ່ງສອດຄ່ອງກັບການເຊັນຊື່ຂອງຝ່າຍ Web:

- ການສ້າງໂນດ: `$new`, `$div`, `$b`, `$span`, `$a` (ແມັບໄປຫາ `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) ແລະ `$root()`
- ການອັບເດດໂນດ: `$txt(el, text)` (ດ້ານໃນຈະດຳເນີນການຕາມ `WeakMap` ເພື່ອຮັກສາ `__CreateText` ແລະ `__CreateRawText` ແລະລວມເຂົ້າໃນການປຸ້ນໝົດໄມໂຄ), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`
- ກົນໄກເຫດການ: `$on(el, evt, fn)` ໃຊ້ການສົ່ງສັນຍານຫຼາຍຊ່ອງທາງໂດຍອີງໃສ່ໂຕເລກ ແລະ ຊຸດຟັງຊັນເອີ້ນກັບ ສຳລັບ `__AddEvent` (ແມັບ `click` ໄປຫາ `tap`); `eventDispatch(token, evt_data)` ຖືກສົ່ງຕໍ່ຈາກຈຸດເຂົ້າສາກສູນກາງເພື່ອກະຕຸ້ນຟັງຊັນເອີ້ນກັບທີ່ໄດ້ລົງທະບຽນໄວ້
- ການຮອງຮັບຕົວປະກອບ: `$esc()` ສົ່ງຄືນຟັງຊັນຍົກເລີກການຜູກທີ່ບໍ່ມີການດຳເນີນການ, ເພື່ອໃຫ້ທາງດ້ານບິນເນສສາມາດເອີ້ນໃຊ້ໄດ້ໂດຍບໍ່ມີເງື່ອນໄຂ

### ວົງຈອນຊີວິດຂອງໜ້າເວັບ ແລະ ການໂຫຼດໃໝ່

ນຳເຂົ້າຈາກ `@webc.site/lynx/page.js`:

- `pageInit(page)`: ບັນທຶກໂນດຮາກຂອງໜ້າເວັບ `PAGE` ແລະ ເຄື່ອງໝາຍ `__GetElementUniqueID`
- `renderFlagSet(flag)`: ກຳນົດວ່າກຳລັງຢູ່ໃນໄລຍະການແຖວສະໜາມຮູບພາບຄັ້ງທຳອິດຫຼືບໍ່, ໃນໄລຍະນີ້ຈະບໍ່ມີການເພີ່ມເວລາແຖວໄມໂຄທັສກິດເພື່ອໂຫຼດໃໝ່
- `flushSchedule()` / `flushNow()`: ໃຊ້ໄມໂຄທັສກິດເພື່ອລວມການປ່ຽນແປງ DOM ຫຼາຍຄັ້ງ, ແລ້ວເອີ້ນ `__FlushElementTree` ເທື່ອດຽວ

### ການເຊື່ອມຕໍ່ຊຸດພາສາແບບສອງເທດ

ນຳເຂົ້າຈາກ `@webc.site/lynx/bridge.js` (ຊື່ຄ່າຄົງທີ່ `MSG_I18N_LOAD` ແລະ `MSG_I18N_DATA` ຖືກກຳນົດໄວ້ໃນ `const.js`):

- `mtsI18nBind(onMessage, i18nApply)`：ໃນເຖຣດຫຼັກ ຈະຟັງຢູ່ `webc:i18n:data`, ເມື່ອໄດ້ຮັບຊຸດພາສາແລ້ວຈະຂຽນລົງໃນຄາຊຊ່ວງເວລາເຮັດວຽກ ແລະ ສົ່ງສັນຍານໃຫ້ໜ້າເວັບໂຫຼດໃໝ່
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`：ໃນເທຣດພາຍຫຼັງ ຈະຟັງຢູ່ຕະຫຼອດເວລາ `webc:i18n:load`, ແລ້ວສະໝຸນໄພຊຸດ JSON ແບບກະທັດຮັດຂອງພາສາທີ່ກ່ຽວຂ້ອງຕາມ `lang_map` ແລ້ວສົ່ງຄືນໃຫ້ເທຣດຫຼັກ

### clipWrite

ນຳເຂົ້າຈາກ `@webc.site/lynx/clip.js`, ແລ້ວໃຊ້ `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` ເພື່ອຂຽນເນື້ອຫາລົງໃນຄລິບບອດຂອງໂຮສ.

### scrollBind

ນຳເຂົ້າຈາກ `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`:ກຳນົດທິດທາງການເລື່ອນຂອງ `scroll-view` ແລະ ເຊື່ອງແຖບເລື່ອນຂອງລະບົບ, ຕິດຕາມເຫດການ `scroll` ແລະ `contentsizechanged` ເພື່ອປັບຕຳແໜ່ງ ແລະ ຄວາມໂປ່ງໃສຂອງແຖບເລື່ອນໃຫ້ສອດຄ່ອງກັນ, ສົ່ງຄືນ `[sync, unmount]`.
