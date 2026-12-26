# ແຄນບັດ 3 ມິຕິ ແລະ ພາບສະຖິດແບບເກົ້າ

ໂດຍຄວາມເປັນມື້ວັນ ເລີ່ມ WebGPU ໂດຍກົງ, ບໍ່ແທ່ງພາບສະແດງຕົວຢ່າງ, ແລະ ບໍ່ຕັ້ງການລໍຖ້າເກີນເວລາ. ເມື່ອຫຼຸດຜ່ອນປະກົດການເຄື່ອນໄຫວ, WebGPU ບໍ່ມີການນຳໃຊ້, ການເປີດຕົ້ນ ຫຼື ການແທ່ງ ຜິດພາດ, ແລະ ເມື່ອເຄື່ອງປະກອບແຕກ, JS ຈະຕິດຕັ້ງ `<img class="StageFallback">` ດ້ວຍວິທີ dynamic, ແລ້ວລາກອອກອັດຕະໂນມັດຫຼັງຈາກກອບທຳອິດຟື້ນຕົວ.

```html
<div class="Stage3d Mark" aria-hidden="true"><canvas></canvas></div>
```

```stylus
.Mark
  width 160px

  &>canvas
    inset 0
    width 100%
    height 100%
```

```js
import logo_url from './res/logo.svg'

const unmount = Stage3d(host, poseMake, render, animate, companion, logo_url)
```

- `fallback_url`: ທີ່ຢູ່ຂອງ SVG ສະຖິດ ທີ່ນຳເຂົ້າຜ່ານ `import` ຂອງ JS. CSS ບໍ່ໃຊ້ `::before` ຫຼື `--stage-image` ອີກຕໍ່ໄປ.

- `poseMake()`: ສ້າງສະຖານະ animation ຂອງ instance ນີ້.
- `render(device, canvas, pose)`: ກັບຄືນແບບ async ເປັນ `[draw, stop, drop]`. ເມື່ອບໍ່ສາມາດສົ່ງຮູບໄດ້, `draw(force, rect)` ຈະກັບຄືນ `false`; `drop()` ສາມາດປ່ອຍຕົວເຊື່ອມການແຕ້ມຕົກຕ້ານໃນຊ່ວງສະຫງຸດ.
- `animate(host, pose, frame, hide, connect)`: ປ່ອຍຕົວເຊື່ອມ lobe ແກນນຳ ແລະ ການປ້ອນຂໍ້ມູນ ແລ້ວກັບຄືນຟັງຊັ່ນຄຸ້ມຄອງ. ເມື່ອ `frame(force, rect, idle)` ກັບຄືນຄ່າ false, frame ໜີ້ຈະກັບຄືນ `SKIP`; frame ສະຫງຸດຈະກັບຄືນ `STOP`; `hide?.()` ໃຊ້ສຳລັບປັບໃໝ່ແບບ sync ເມື່ອອອກຈາກ viewport, ຊຸບໜ້າ ຫຼື ຫຼຸດຜ່ອນການເຄື່ອນໄຫວ.
- `companion`: canvas ຕື່ມໃ (ເລືອກໄດ້) (ເຊັ່ນ [ຕົວເກົ້າ 3D](../../../Word3d/i18n/zh/README.md)), ຮັບ `(device, host, pose)` ແລ້ວກັບຄືນ `[sync, release, reset, connect, rest]` (ສອງຢ່າງສຸດທ້າຍອາດປັດເປັນແບບບໍ່ມີໄດ້). ເມື່ອ canvas ຕື່ມໃຫ້ການ, ບໍ່ແກ້ກັບ canvas ຫຼັກສູນການເດີນຕໍ່.
- ຕິດຕັ້ງຄັ້ງທຳອິດ, ຖ້າປິດຜ່ອນການເຄື່ອນໄຫວ, ອົງປະກອບຈະບໍ່ຂໍອຸປະກອນ, ຮອດເມື່ອຟັງຊັ່ນການເຄື່ອນໄຫວຖືກປິດຄືນແລ້ວຈຶ່ງຕັ້ງຄ່ອງ. ເມື່ອອຸປະກອນບໍ່ໃຊ້ໄດ້, ຕັ້ງຄ່ອງລົ້ງ, ຕົກຕ້ານການແຕ້ມ ຫຼື ອຸປະກອນຫາຍໄປ, ຮັກສາຮູບສະໝັກໄວ້, ບໍ່ລອງຄືນແບບອັດຕະໂນມັດ.
- ກັບຄືນຟັງຊັ່ນປ່ອຍອອກ `unmount()` ທີ່ເຮັດຫຼາຍຄັ້ງກໍ່ໄດ້ຜົນດຽວກັນ, ຈະປ່ອຍອອກທາງກາງຂອງການຕັ້ງຄ່ອງ async ກໍ່ບໍ່ຈະເລີ່ມ lobe ຕໍ່.
