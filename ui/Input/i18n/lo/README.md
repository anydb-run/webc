# ເວັ້ນປ້າຍລອຍ ວິຍົມເຂົ້າຂໍ້ຄວາມແບບແກ້ວຂອງແຫຼວ

ວິຍົມເຂົ້າຂໍ້ຄວາມແບບເວັ້ນປ້າຍລອຍ ທີ່ສ້າງດ້ວຍ CSS ລ້ວນໆ; ເມື່ອຍັງບໍ່ໄດ້ເຂົ້າຂໍ້ຄວາມ ເວັ້ນປ້າຍຈະຢູ່ກາງເພື່ອເປັນຄຳແນະນຳ, ເມື່ອໄດ້ focus ຫຼືມີເນື້ອຫາຢູ່ແລ້ວ ຈະຫຍຸບລົງແລະຍ້າຍຂຶ້ນເປັນເວັ້ນປ້າຍດ້ານເທິງຢ່າງນຸ່ມນວນ; ທັງຍັງສົ່ງອອກຟັງຊັນໂຍກທີ່ເບົາບາງ ເພື່ອໃຫ້ສາມາດອັບເດດເວັ້ນປ້າຍ ແລະ ຄຳແນະນຳຢູ່ບ່ອນເດີມໄດ້ເມື່ອປ່ຽນພາສາ ໂດຍບໍ່ເສຍເນື້ອຫາທີ່ເຂົ້າ ແລະ ຈຸດ focus

## ຕົວຢ່າງການໃຊ້ງານ

```js
const [in_email, setEmail, un_email] = Input(form, '', 'email'),
  [in_pass, setPass, un_pass] = Input(form, '', 'password'),
  [in_url, setUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    setEmail(email)
    setPass(pass, pass_hint(8))
    setUrl(verify_url)
  })
```

ໜ້າ HTML ແບບ

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## ຈໍແກ້ວແລະພາຣາມິເຕີ

- `Input(dom, val = '', type = 'text', cls = '')`：ຕິດຕັ້ງ `<label class="Input">` ຕົ້ມຢາງກັບ `dom` ແລະກັກຄືນຄ່າ `[ipt, set, unmount]`
- `ipt`：ອົງປະກອບ `<input>` ຍອດພື້ນ, ສາມາດອ່ານ ແລະ ຂຽນ `.value` ຫຼື ຕັ້ງຄ່າ `.disabled = true` ໄດ້ໂດຍກົງ
- `set(label, hint?)`：ປັບໃໝ່ຂໍ້ຄວາມ label ທາງຍອດ ຢູ່ບ່ອນດຽວ; ເມື່ອສົ່ງຄ່າ `hint` ຈະປັບໃໝ່ hint ດ້າງຫຼັງໃນສະຖານະ focus ໃຫ້ກົງກັນ (ຖ້າບໍ່ໄດ້ສົ່ງ ຫຼື ຄ່າເປັນວ່າງ ຈະຮັກສາຄ່າ `' '` ເພື່ອຂັບ CSS ສະຖານະປ່ຽນ)
- `unmount()`：ຖອດອອກ node ແລະ ຄັດເປື່ອນ

## ລະໂອບສະໄລ້ ແລະ ຄຳອະທິບາຍສະຖານະ

- `.Input`：ໂດຍຄັ້ງ ແຖວ `52px` ຕົ້ມຢາງແບບແກ້ວຂອງແຫ່ງ, ສະໜັບສະໜູນ RTL ແລະ ແສງ focus ຕົ້ມຢາງ
- `.Input.Sm`：ແບບບໍ່ໃຫຍ່ ແຖວ `42px` ແລະ ຂອບໝຸນ `10px`, ເໝາະກັບ toolbar ແລະ ໂຄງ form ຮ່າງມື
- `.Input.Mono`：ປ່ຽນຟອນຕຂໍ້ຄວາມທີ່ປ້ອນ ເປັນຟອນຕ monospace `--font-mono`, label ຍັງເກັບຢູ່ຟອນຕ sans-serif ທຳມະດາ
- `.Input.Err`：ສະຖານະຂາດພ້ອມກວດ, ຂອບ, ແສງ focus, cursor ແລະ label ທາງຍອດ ທັງໝົດປ່ຽນເປັນສີແດງໂທ້ຖ້າ
- `input:disabled`：ສະແດງສະຖານະຕົ້ມຢາງ ລວມ ລະໂອບສະວາດ ແລະ cursor ຕົ້ມແຈ້ງ
