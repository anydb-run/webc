# @webc.site/3d

ເຄື່ອງມືແປ້ນ CLI ສຳລັບຕົວດຸ່ມ WGSL, ແປະໂຫຼດ Rspack ແລະ benchmark ກວດສອບ WebGPU ສຳລັບ WebC 3D assets. ບໍ່ມີຂອບ runtime ທຳ, ໄປສະໜາມບໍ່ຕ້ອງ decode.

ສ່ວນປະກອບສຳລອງກັບການສ້າງເວັບໄຊດຳເນີນການບີບອັດຊັອດເດີໂດຍໃຊ້ເລືອກດຽວກັນ. ຈຸດເຂົ້າໃຊ້ສຳລອງຖືກສ້າງຂຶ້ນໃນໜ່ວຍຄວາມຈຳ ໂດຍບໍ່ຂຽນສະກຣິບຊົ່ວຄາວ. ສະກຣິບໃຊ້ຕົວບີບອັດຜ່ານການນຳເຂົ້າໂດຍປົກກະຕິ `import pack from '@webc.site/3d'`.

## ຕັ້ງແບບ ແລະ ດຸ່ມອັດສະຫຼະ

ຕັ້ງແບບເປັນຂອບ dev ທາງເລືອກ:

```sh
bun i -D @webc.site/3d
```

ຫຼັງຈາກໂປຣເຊັກຕຕັ້ງແບບ `@webc.site/3d` ແລ້ວ, `@webc.site/rsbuild` ຈະໃຊ້ `@webc.site/3d/loader.js` ອັດສະຫຼະ ດຸ່ມທຸກໆໄຟລ໌ `*.wgsl.js` ໃນ build production; ເວັບທີ່ບໍ່ຕັ້ງແບບຊຸດນີ້ບໍ່ຮັບຜົນກະທົບເລີຍ.

## ແປ້ນ CLI

- `webc-3d mesh <ດັງກະດາດອະສັງໄພ...>`: ກວດສອບເອກະລັກທີ່ຜະລິດ, ຂອບເຂດຊ່ວງ ແລະ ຄວາມສອດຄ່ອງກັບ Safari, ບໍ່ຈຳເປັນຕ້ອງເປີດບຣາວເຊີ
- `webc-3d pack <shader.wgsl.js> [-o <out>]`：ດຸ່ມ shader ແລະ ອອກບໍລິມາດ raw / gzip / Brotli ກັບ ອັດສະພາດຸ່ມ
- `webc-3d check <shader.wgsl.js...>`: ໃຊ້ `--browser chrome|webkit|safari|both|all` ເພື່ອເລືອກ browser (ໂດຍເລີ່ມຕົ້ນ `chrome`, `both` ໝາຍເຖິງ headless `chrome` ແລະ offscreen `webkit`), ຫັດຄັບຮູບແບບແຕະພັດ ແລະ ຮູບແບບຫຍໍ້ ພ້ອມກັນ, ຖ້າມີຂໍ້ຜິດພາດຫຼື warning ຈະ exit ດ້ວຍ status ບໍ່ເປັນສູນ
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: ສະກຸດ `bench.js` ທີ່ຢູ່ໃນ asset directory, ວັດຂະໜາດ shader, ເວລາ initialization, ເວລາ CPU ແລະ WebGPU
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: ຕາມ `bench.js` ອອກ screenshot ແຕ່ລະ stage, ຖ້າລະບຸ `--diff` ຈະສະແດງ pixel error statistics
- `webc-3d preview <assetDir> [-p 3200]`：ເລີ່ມ preview service real-time ທີ່ມີຕົວປ່ຽນ background ທ່າ/ຄຳ ແລະ ຕົວຊີ້ frame rate
- `webc-3d audit <target>`: ກວດສອບ build directory ຫຼື URL; ໂດຍເລີ່ມຕົ້ນໃຊ້ headless `chrome`, ສາມາດໃຊ້ `--browser webkit` ງານ offscreen WebKit ຂອງ macOS, `--browser both` ງານ headless ສອງ engine; ໃຊ້ `--paths` ລະບຸ page, ໃຊ້ `--viewports` ລະບຸ viewport, ໃຊ້ `--wait` ລະບຸ millisecond ທີ່ຕ້ອງລໍຖ້າຫຼັງຈາກ ready; ເຟນທ້ອງໜ້າທີ່ມີຫົວຂໍ້ 3D ຈະກວດ glyph contrast ຫຼັງ stroke ສຳເຮັດ (URL mode ມໍ່ສາມາດຈັບ error ໃນໄລຍະ load ຕົ້ນຕໍ່)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` ກວດເລກອະນຸພາກໂດຍກົງ ຂ້າມການກໍ່ສ້າງເວັບໄຊທ໌ ແລະ ການກວດຕົວໜ້າ. ຖ້າຕ້ອງການເບິ່ງພາບເຄື່ອນໄຫວໂດຍດຽວ ໃຫ້ຫຼິ້ນ `webc-3d preview ui/Captcha3d` ແລ້ວກົດຮູບພາບເພື່ອຫຼິ້ນໃໝ່. ໄຟລ໌ `bench.js` ຂອງອະນຸພາກ ສາມາດກຳນົດຄວາມສູງໄດ້ຜ່ານ `cssHeight` ແລະ ສ້າງບາຍທຕົວຢ່າງໄດ້ຜ່ານ `fixture()` ໃນ Bun ສ່ວນ `poseMake(data)` ໃນ browser ຈະຮັບບາຍທຕົວຢ່າງນັ້ນ.
- `webc-3d verify <build directory> <asset directory...> -o <output directory>`: ກວດ mesh, shader, benchmark, keyframe ແລະເຟນຈິງກ່ອນ delivery, ໃນ round ດຽວກັນ ໃຊ້ headless browser ຫຼື Safari automation window ແຕ່່າໜຶ່ງ ແລະ release ເມື່ອ end, ມີ error ຫຼືຮັບ interrupt signal; ໂດຍເລີ່ມຕົ້ນໃຊ້ headless ສອງ engine `both` (`chrome` + offscreen `webkit`), ຈະ launch Safari window ຈິງ ກໍ່ແມ່ນເມື່ອລະບຸ `--browser safari` ຫຼື `all` ແທ້ໆ, ປະກອບສະໜັບສະໜູນ `WEBC_SAFARI_DRIVER=mcp` ເພື່ອໃຊ້ MCP driver ຂອງ system, `WEBC_SAFARI_DRIVER=tp` ກວດ technical preview ແບບດຽວ, ເມື່ອ fail ຈະ return exit status ບໍ່ເປັນສູນ
- code ຕົວທຳອິດຂອງ offscreen `webkit` driver ຢູ່ທີ່ `native/webkit/`, ລັ້ງທຳອິດຈະໃຊ້ `zig cc` (fallback `/usr/bin/clang`) ຫັດຄັບ ແລະ cache ຢູ່ `.cache/webkit-runner`
- ເມື່ອ Safari ອັດຕະໂນມັດຍັງບໍ່ໄດ້ຮັບອະນຸຍາດ, ແຕະເບີບຣອຍພະຍາຍາມຂໍອະນຸຍາດໂດຍບໍ່ຕ້ອງມີການສະທ້ອນເທົ່ານັ້ນ; ເມື່ອບໍ່ມີສິດ ຫຼື ຕ້ອງການໃຫ້ພ້ອມລະຫັດຄຳ ຈະສະແດງຂໍ້ຜິດພາດໂດຍກົງ

## ຂໍ້ຈຳກັດ shader

- ໃຊ້ identifier English, constant floating-point ແບບ decimal ແລະ comment line; comment block ຈະທຳໃຫ້ compression ແລ້ມ
- ຄັດເກັບຊື່ entry (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), ຊື່ attribute ແລະ vector component
- ຫຼັງຈາກປ່ຽນ compression rule, ໃຊ້ `webc-3d check` ແລະ `webc-3d shot --diff` ກວດ compile ແລະ visual equivalence
