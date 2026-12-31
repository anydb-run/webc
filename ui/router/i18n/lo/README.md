# ການກຳນົດເສັ້ນທາງລູກຄ້າ ແລະ ການປ່ຽນໜ້າ

ໃຊ້ສີ່ຟັງຊັນທີ່ຈຳເປັນເພື່ອເລີ່ມຕົ້ນການກຳນົດເສັ້ນທາງ. ຫຼັງຈາກກຳນົດພຶດຕິກຳທີ່ເລືອກໄດ້, ໃຫ້ເອີ້ນ `mount(main)` ເພື່ອເຊື່ອມຕໍ່ກັບໂຕກ່ອງຫຼັກ ແລະ ເລີ່ມດັດສອບລິ້ງພາຍໃນເວັບໄຊ.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## ສີ່ຟັງຊັນທີ່ຈຳເປັນ

- `routeParse(pathname, hash)` ສົ່ງຄືນ `[lang, out, hash, canonicalPath?]`, ເຊິ່ງແມ່ນພາສາ, ລະຫັດລະບຸໜ້າ, ຈຸດໝາຍ ແລະ ເສັ້ນທາງມາດຕະຖານຕາມລຳດັບ.
- `pageLoad(lang, out, signal)` ດຶງຂໍ້ມູນໜ້າເວັບ, ສົ່ງຄືນ `[RT_OK, page_li, side_li?]`. ຫາກບໍ່ພົບໜ້າເວັບຈະສົ່ງຄືນ `[RT_NOT_FOUND, page_li]`, ຫາກເຄືອຂ່າຍບໍ່ສຳເລັດຈະສົ່ງຄືນ `[RT_NET_ERR, err]`.
- `viewLoad(page_li, is_nf, signal)` ໂຫຼດໂມດູນວິວ, `is_nf` ບົ່ງຊີ້ວ່າເປັນໜ້າ 404 ຫຼືບໍ່.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` ເຊື່ອມຕໍ່ວິວ, ສາມາດສົ່ງຄືນຟັງຊັນຖອນອອກຂອງໜ້ານີ້.

## ພຶດຕິກຳທີ່ເລືອກໄດ້

- `setKeepScroll(['ui/index'])` ກຳນົດລາຍການທີ່ຕ້ອງຈື່ສະຖານະການເລື່ອນໜ້າຕາມລະຫັດລະບຸໜ້າ. ເມື່ອອອກຈາກໜ້າຈະບັນທຶກສະຖານະຕາມເສັ້ນທາງ ແລະ ຄ່າຄົ້ນຫາ, ເມື່ອກັບມາຜ່ານລິ້ງທົ່ວໄປຈະກູ້ຄືນທັນທີຫຼັງຈາກເຊື່ອມຕໍ່ວິວ. ສຳລັບລິ້ງທີ່ມີຈຸດໝາຍຈະໄປທີ່ຈຸດໝາຍກ່ອນ, ການກົດຂ້າງໜ້າ ແລະ ຂ້າງຫຼັງຂອງເບຣົາເຊີຍັງຄົງກູ້ຄືນສະຖານະຕອນອອກຈາກໜ້າ.
- `setSkip(prefix_li)` ກຳນົດຄຳນຳໜ້າຂອງເສັ້ນທາງທີ່ຈະຂ້າມ. `setHashRoute(true)` ໃຊ້ສຳລັບການກຳນົດເສັ້ນທາງດ້ວຍຈຸດໝາຍໃນເວລາອອກລາຍ. `setCache(false)`, `setPrefetch(false)` ປິດການເຊົ່າຄືນໜ້າເວັບ ແລະ ການດຶງຂໍ້ມູນລ່ວງໜ້າເມື່ອເລື່ອນເມົ້າໄປຢູ່ເທິງລິ້ງຕາມລຳດັບ.
- `setOnStart(fn)` ດຳເນີນການ `fn(url)` ກ່ອນການຂໍຂໍ້ມູນ, ສາມາດສົ່ງຄືນຟັງຊັນທີ່ບົ່ງຊີ້ໃຫ້ຢຸດການໂຫຼດ. `setInitialCleanup(fn)` ສະໜອງໂລຊິກການຖອນອອກສຳລັບໜ້າເລີ່ມຕົ້ນ.
- `setOnSwap(fn)` ດຳເນີນການ `fn(page_li, side_li, route_li, is_nf, signal)` ກ່ອນການປ່ຽນວິວ. `setOnDone(fn)` ດຳເນີນການ `fn(url, canonicalPath, hash, is_nf)` ຫຼັງຈາກສຳເລັດ. `setOnError(fn)` ຮັບ `fn(url, err)`.

## ການດຳເນີນການກັບໜ້າເວັບ

`go(url, force?)` ເລີ່ມການນຳທາງ, `curState()` ອ່ານສະຖານະປັດຈຸບັນ, `cacheClear()` ລຶບຂໍ້ມູນເຊົ່າຄືນ. ເມື່ອອອກຈາກແອັບພລິເຄຊັນໃຫ້ເອີ້ນ `unmount()` ເພື່ອຍຸດການຂໍຂໍ້ມູນທີ່ຍັງດຳເນີນຢູ່, ລຶບການຕິດຕາມ ແລະ ຖອນອອກຈາກໜ້າປັດຈຸບັນ.
