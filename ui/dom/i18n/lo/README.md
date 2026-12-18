# ຄັງປະຕິບັດການພື້ນຖານ DOM ຂອງ Web ແບບ native ທີ່ມິນິມອນ

ຊຸດເຄື່ອງມືສຳລັບການຈັດການ DOM ພື້ນເມືອງຂອງໂປຣແກຣມທ່ອງເວັບ ການຜູກເຫດການ ແລະ ການເຮັດຄວາມສະອາດແບບ idempotent ທີ່ບໍ່ມີການເພິ່ງພາພາກສ່ວນທີສາມ ທົດແທນລະຫັດແບບບູມເທີແລດທີ່ຂຽນດ້ວຍມື ແລະ ຮອງຮັບການທົດສອບ DOM ແບບ headless

## ຕົວຢ່າງການນຳໃຊ້

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'ຢືນຢັນ')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## ສ່ວນຕ່າງໆອະດີບອດ

- ການສ້າງຈຸດ：`$new(tag, cls)`、`$div(cls)`、`$b(cls)`、`$btn(cls)`（ຕັ້ງຄ່າ `type="button"` ອັດຕະໂນມັດ）、`$span(cls)`、`$a(cls)`、`$img(cls)`、`$scroll(cls)`
- ການອ່ານ ແລະ ຂຽນຈຸດ：`$txt(el, text)`、`$cls(el, cls)`、`$toggle(el, cls, on)`、`$attr(el, key, val)`、`$get(el, key)`、`$has(el, cls)`、`$find(root, cls)`、`$style(el, obj)`
- ການປະຕິບັດຮູບຕົ້ນໄມ້：`$add(parent, ...children)`、`$ins(parent, child, ref)`、`$rm(parent, child)`、`$clear(el)`、`$root()`
- ເຫດການ ແລະ ການລ້າງ：`$on(el, evt, fn, opt)`（ຮອງຮັບການແກ້ໄຂ `tap -> click` ແລະ ການຕິດຕາມການເລື່ອນແບບບ້ຽມບັງ）、`$hub(target, evt, fn)`（ອີງໃສ່ `WeakMap + Set` ເພື່ອແບ່ງປັນການຕິດຕາມແບບເດີມຕາມເຫດການປະເດັດ ແລະ ວນີບອດອັດຕະໂນມັດເມື່ອຫາຍໄປ）、`$esc(fn)`、`un = $un(un_li, onDone)`
