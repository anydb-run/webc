# ການກຳນົດຄ່າເຄືອຂ່າຍ ແລະ ອິນເຕີເຟດລະດັບໂລກ

ໂມດູນເຄື່ອງມືການກຳນົດຄ່າ ແລະ ການສົ່ງຄຳຮ້ອງຂໍແບບເບົາບາງລະດັບໂລກ ທີ່ອີງໃສ່ `@i18n.site/icode/hix/net.js`, ບໍ່ມີການປ່ຽນແປງ `globalThis.fetch`.

- `netConf(opt_li)`: ກຳນົດຄ່າພື້ນຫຼັງ API, ຊັ້ນການສົ່ງຂໍ້ມູນ, ຜູ້ປະມວນຜົນລະຫັດກວດສອບ ແລະ ຟັງຊັນກັບຄືນເມື່ອເກີດຂໍ້ຜິດພາດລະດັບໂລກ ຕາມລາຍການຄູ່ `[ຄ່າຄົງທີ່ກີ, ຄ່າ]`
- `apiUrl(path)`: ເຊື່ອມຕໍ່ເສັ້ນທາງສຳພັດເຂົ້າກັບພື້ນຫຼັງ `NET_API` (`CONF[NET_BASE]`) ລະດັບໂລກ, ສ່ວນທີ່ຢູ່ອາໄສສົມບູນຈະຖືກສົ່ງຄືນເປັນເດີມ
- `fReq` / `fTxt` / `fJson` / `fBin`: ໂດຍປົກກະຕິຈະພາຂໍ້ມູນຢັ້ງຢືນ ແລະ ສົ່ງຫົວຂໍ້ພາສາ `accept-language` ຂອງ `@webc.site/i18n` ໃນປັດຈຸບັນໄປນຳ, ຖ້າເກີດຂໍ້ຜິດພາດດ້ານເຄືອຂ່າຍ ຫຼື ສະຖານະບໍ່ສຳເລັດ ຈະກະຕຸ້ນ `NET_ON_ERR` ໂດຍອັດຕະໂນມັດ
- `fRaw(url, init)`: ເຊື່ອມຕໍ່ `apiUrl`, ພາຂໍ້ມູນຢັ້ງຢືນ ແລະ `accept-language` ໄປນຳ ແລະ ສົ່ງຄືນ `[status, Uint8Array]`, ສຳລັບສ່ວນປະກອບທີ່ຕ້ອງການແຍກສະຖານະດ້ວຍຕົນເອງໃນການປະກອບສ່ວນຂໍ້ມູນແບບ binary
- `optPick(opt_li, key)`: ອ່ານຂໍ້ມູນການກຳນົດຄ່າຈາກລາຍການ `[[ກີ, ຄ່າ], ...]` ຕາມລຳດັບການຂຽນທັບໃໝ່

## ຄ່າຄົງທີ່ຂອງຂໍ້ມູນການກຳນົດຄ່າ

- `NET_API`: ພື້ນຫຼັງ API ເປັນຫຼັກ, ຂຽນດ້ວຍ `set(NET_BASE, val)`
- `NET_FETCH`: ຟັງຊັນການສົ່ງຂໍ້ມູນທີ່ກຳນົດເອງ `(url, init) => Promise<Response>`, ຖ້າສົ່ງ `null` ໄປຈະກັບຄືນໃຊ້ `fetch` ດັ້ງເດີມ
- `NET_ON_CAPTCHA`: ຟັງຊັນຈັດການລະຫັດກວດສອບທີ່ລົງທະບຽນໃຫ້ກັບ `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`: ຟັງຊັນກັບຄືນເມື່ອເກີດຂໍ້ຜິດພາດລະດັບໂລກ `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// ກຳນົດຄ່າພື້ນຫຼັງອິນເຕີເຟດລະດັບໂລກ, ໜ້າຕ່າງປັອບອັບລະຫັດກວດສອບ ແລະ ການແຈ້ງເຕືອນຂໍ້ຜິດພາດ
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
