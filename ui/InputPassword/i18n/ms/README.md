# Kotak input yang membolehkan paparan kata laluan

Jalankan `webc add InputPassword`. Komponen ini menggunakan semula label terapung dan kotak input asli daripada [Input](https://webc.site/zh/ui/Input). Klik ikon mata di sebelah kanan untuk menukar antara paparan dan pemborgongan, sambil mengekalkan nilai input dan kedudukan kursor.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Kata laluan baharu', 'Sila masukkan kata laluan baharu')
```

- `InputPassword(dom, value?, cls?)` secara lalai menyembunyikan kata laluan, dengan nilai awal kosong. `cls` menyokong [gaya Input](https://webc.site/zh/ui/Input) seperti `Sm`, `Err`, dan lain-lain.
- Log masuk secara lalai menggunakan `current-password`. Semasa mendaftar atau menetapkan semula kata laluan, tetapkan `input.autocomplete` kepada `new-password`.
- `init(label, hint?)` mengemas kini label dan petunjuk fokus secara serentak. Jika petunjuk ditinggalkan, petunjuk lama akan dipadamkan. Boleh dipanggil dalam fungsi balik `$i18n`. Teks baca skrin bagi butang paparan dikemas kini oleh komponen itu sendiri.
- Apabila `input.disabled = true` ditetapkan, butang paparan akan disembunyikan. Panggil `unmount()` untuk mengosongkan kata laluan, serta membuang nod dan pendengar.
