# ການຍ້າຍໜ້າ SSG ໂດຍບໍ່ຕ້ອງຮີບໂຫຼດໃໝ່ ແລະ ວົງຊີວິດຂອງໜ່ວຍເອກະລາດ

ເຄື່ອງຈັກ PJAX ເພີ່ມພະລັງເທື່ອລະຂັ້ນ ໂດຍອີງໃສ່ `ui/link` ແລະ Fetch + DOMParser (ໃຊ້ໄດ້ສະເພາະ Web): ດຶງເອົາ HTML ຈາກເວັບດຽວກັນຂອງເປົ້າໝາຍໂດຍອັດຕະໂນມັດ, ຈັດໃຫ້ສະໄຕລ໌ສ່ວນຫົວ ແລະ ສະຄຣິບໂມດູນຕາມຄວາມຕ້ອງການ, ຖອນໜ່ວຍເອກະລາດຂອງໜ້າເກົ່າ ແລະ ເຊື່ອມໜ່ວຍເອກະລາດຂອງໜ້າໃໝ່.

## ຕົວຢ່າງການໃຊ້

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## ອິນເຕີເຟສ໌ທີ່ສົ່ງອອກ ແລະ ຄ່າຄົງທີ່ສຳລັບການຕັ້ງຄ່າ

- `pjaxInit(conf_li)`: ສົ່ງການຕັ້ງຄ່າເຂົ້າໃນຮູບ `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`), ສົ່ງຄືນ `[go, unmount]`
- `pjaxHook(key, mountFn)`: ລົງທະບຽນຟັງຊັນກຳກັບການເຊື່ອມໜ່ວຍເອກະລາດຂອງໜ້າ `mountFn(main, url, path, hash) => unmount` ໂດຍບໍ່ຜົນສະທ້ອນຊ້ຳ ຂ້າມ Bundle ດາວເຂົ້າຫຼາຍຂໍ້
- `pjaxGo(url)`: ສັ່ງໃຫ້ເກີດການຍ້າຍໜ້າພາຍໃນເວັບໄຊໂດຍບໍ່ຕ້ອງຮີບໂຫຼດໃໝ່ ຜ່ານການຂຽນໂປຣແກຣມ
