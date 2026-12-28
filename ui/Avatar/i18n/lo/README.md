# ຮູບສ້າງວັດວົງ

ວາງເຄື່ອນ `webc add Avatar`. ສະແດງຮູບສ້າງໃນລາຍການບັນຊີ ຫຼື ເນື້ອທີ່ສ່ວນຕົວ, ຮູບພາບຈະຖືກຕັດຕາມຈຸດກາງເປັນຮູບວັດວົງ.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` ເຊື່ອມຮູບພາບ ແລະ ຄືບຄືນ function ປ່ອດ. ເມື່ອມີຊື່ສັກຢູ່ໃກ້ຮູບພາບແລ້ວ ຈຳລອງຂໍ້ຄວາມ alt ໄດ້.
- ເມື່ອບໍ່ມີ URL ຮູບສ້າງ ບໍ່ຈຳເປັນຕ້ອງເຊື່ອມ. ເມື່ອໂຫຼດຮູບພາບລົ້ມເຫຼວ ອົງປະກອບຈະລູກຕົນເອງ, ບໍ່ສະແດງຕັກຂໍ້, ຮູບ placeholder ຫຼື ຮູບຕັກ.
- ຮູບສ້າງແບບ static ສາມາດໃຊ້ export ທີ່ມີຊື່ `avatarClass(dom, cls, alt?)`. ໃຫ້ `.Avatar.Sunset` ເຊັດ `background-image: url('./svg/sunset.svg')`, ກະຕຸ້ນ `avatarClass(host, 'Sunset', 'Mira')` ໄດ້. ຄຳຄືບຄືນກໍ່ແມ່ນ function ປ່ອດ ເຊັ່ນກັນ.
- ເສັ້ນຜ່າສູນກາງໂດຍເອກະພາບແມ່ນ 40 ພິກເຊວ, ເຊັດ `--avatar-size` ທີ່ container ເພື່ອປັບຂະໜາດ. ກະຕຸ້ນ `unmount()` ເວລາອອກຈາກໜ້າ.

[Auth](https://webc.site/zh/ui/Auth) ໃຊ້ URL ຮູບສ້າງແບບເລືອກໄດ້ຈາກລາຍການບັນຊີ. ຮູບສ້າງຢູ່ທ້າຍແຖວບັນຊີ. ຮູບສ້າງຂອງບັນຊີທີ່ logout ແລ້ວໃຊ້ grayscale filter, ບັນຊີອື່ນກະລັງສີຕົ້ນສະບັບ.
