# ໂຣດເດີ JSON ແບບເພີ່ມເຕີມຂ້າງຄລາຍແອນດ໌ ທີ່ອີງໃສ່ໂປຣໂຕຄອລແອຣເຣຍລ້ວນ

ຕັດຂ້ອນລິ້ງພາຍໃນເວັບໄຊດຽວກັນ, ປ່ຽນໜ້າໂດຍບໍ່ຕ້ອງໂຫຼດໃໝ່ຜ່ານການໂຫຼດຂໍ້ມູນແອຣເຣຍລ້ວນ, ຮອງຮັບການຍົກເລີກການເຮັດວຽກຂະໜານ, ການເກັບຄາຊູໃນໜ່ວຍຄວາມຈຳ, ການດຶງຂໍ້ມູນລ່ວງໜ້າເມື່ອເລື່ອນເມົ້າ, ການຈື່ສະຖານະການເລື່ອນ, ການປ່ຽນໜ້າຢູ່ກັບທີ່ເມື່ອເກີດ 404 ແລະ ຫູກການໂຫຼດຕາມຄວາມຄືບໜ້າ。

## ຕົວຢ່າງການໃຊ້

```js
const [go, curState, cacheClear, unmount] = routeInit(
  (pathname, hash) => ['zh', pathname.slice(1) || 'index', hash],
  async (lang, out, signal) => {
    const res = await fetch('/d/' + lang + '/' + out + '.json', { signal })
    if (res.status === 404) return [RT_NOT_FOUND, [5]]
    return [RT_OK, await res.json()]
  },
  async (page_li) => viewLoad(page_li[0]),
  (main_el, [tpl, mount], page_li) => mount(main_el, page_li),
  { main: 'main.SiteMain', prefetch: false }
)
```

## ພາລາມິເຕີ ແລະ ສິ່ງທີ່ສົ່ງອອກ

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`：ຕັ້ງຄ່າໂຣດເດີ ແລະ ສົ່ງຄືນ `[go, curState, cacheClear, unmount]`
- ການຕັ້ງຄ່າທີ່ເລືອກໄດ້：`main` (ຖັງຫຼັກ ຫຼື ຕົວເລືອກ, ຄ່າເລີ່ມຕົ້ນ `main.SiteMain`), `skip_li` (ຂ້າມຄຳນຳໜ້າ), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- ລະຫັດສະຖານະ：`RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- ດັດຊະນີຂອງທູເປິນໂຣດເດີ：`R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- ດັດຊະນີຂອງທູເປິນທີ່ສົ່ງຄືນ：`RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
