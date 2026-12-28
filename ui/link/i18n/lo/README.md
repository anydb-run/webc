# ຂັດຈັງຫວະການໂຫຼດໜ້າເວັບໃໝ່ພາຍໃນເວັບໄຊ ແລະ ເປີດລິ້ງພາຍນອກໃນແຖວໜ້າໃໝ່

ເຄື່ອງມືຈັດປະເພດລິ້ງ ແລະ ຍຸດການຄລິກ ດ້ວຍ JS ງ່າງດຽວ ສຳລັບໂບຣວເຊີ, ລິ້ງ HTML same-origin ຈະຖືກສົ່ງໄປໃຫ້ router ກວດຄຸມ, ລິ້ງນອກຈະຖືກຕັ້ງໃຫ້ເປີດໜ້າຕ່າງໃໝ່ໂດຍອັດຕະໂນມັດ (ໃຊ້ໄດ້ສະເພາະ Web ເທົ່ານັ້ນ).

## ຈຸດສຳຄັນໃນການເຊື່ອມຕໍ່

ເມື່ອໃນ container ມີລິ້ງ dynamic ຫຼາຍໂຕ, ໃຫ້ bind ແຕ່ມັດດຽວ `linkBind(root, onNav)`. `onNav` ຮັບ target URL, ວ່າເປັນໜ້າດຽວກັນຫຼືບໍ່, anchor ແລະ ລິ້ງຕົ້ນສະບັບ. ໜ້າທີ່ [router](https://webc.site/zh/ui/router) ກວດຄຸມຢູ່ແລ້ວບໍ່ຕ້ອງ bind ຊ້ຳ. ເມື່ອ unmount container, ໃຫ້ run ເຟັງຊັນ unbind ທີ່ໄດ້ຮັບກັບມາ.

## ຕົວຢ່າງການໃຊ້ງານ

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## ອິນເຕີເຟສ໌ທີ່ສົ່ງອອກ

- `selfLink(a, e, skip_li?, local?)`: ລິ້ງ HTML same-origin ຈະຖືກຍຸດ navigation ແບບ default ແລະ ກັບຄ່າ `[url, same_doc, hash]` (ລິ້ງນອກຈະຖືກເຕີມ `target="_blank"` ກັບ `rel="noopener noreferrer"` ໂດຍອັດຕະໂນມັດ ແລະ ກັບຄ່າ `null`)
- `linkBind(root, onNav, skip_li?, local?)`: ສ້າງ proxy ສຳລັບ event `click` ເທິ container, callback signature ແມ່ນ `(url, same_doc, hash, link)`, ກັບຄ່າເຟັງຊັນ unmount
- `DEFAULT_SKIP_LI`：ລາຍການຄ່າເລີ່ມຕົ້ນຂອງບູລະພະທີ່ຈະຂ້າມຊັບພະຍາກອນສະຖິດ（`/static/`, `/ls/`, `/font/` ແລະ ອື່ນໆ）
- `local` ມີ default ເປັນ `false`. ເວລາ preview ໄຟລ໌ local, ນຳສົ່ງ `true` ໃຫ້ຍຸດລິ້ງ root path ແລະ anchor ທີ່ເປັນ protocol ດຽວກັນ.
