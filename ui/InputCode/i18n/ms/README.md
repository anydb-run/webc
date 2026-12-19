# Kemasukan kod pengesahan dan kiraan detik penghantaran semula

Jalankan `webc add InputCode`. Satu komponen memasang dua kotak input untuk akaun dan kod pengesahan, serta menetapkan dua baris teks sekali gus.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('E-mel', 'Kod pengesahan', 'Sila masukkan kod pengesahan dalam e-mel')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` secara lalai menggunakan e-mel, dan akaun wajib diisi. Jika format tidak betul, mesej amaran dipaparkan di bawah medan akaun dan penghantaran dihentikan. Untuk borang SMS, hantar `'tel'`, kemudian panggil `init('Nombor telefon', 'Kod pengesahan', 'Sila masukkan kod pengesahan dalam SMS')`.
- `init(account_label, code_label, hint?)` mengemas kini kedua-dua label dan mesej petunjuk kod pengesahan secara setempat. Jika mesej petunjuk ditinggalkan, mesej lama akan dipadamkan. Apabila menukar bahasa, nilai input, fokus dan kiraan detik akan dikekalkan.
- `sendCode(account, signal)` menerima rentetan e-mel atau nombor telefon yang telah dipadamkan ruang kosong di hadapan dan belakang, serta `AbortSignal`. Ia boleh mengembalikan terus bilangan saat yang perlu ditunggu, atau mengembalikan `Promise<number>`. Contoh demonstrasi secara lalai mengembalikan `60`, iaitu penghantaran semula dibenarkan selepas 60 saat. Semasa integrasi sebenar, bilangan saat yang dikembalikan oleh pelayan hendaklah digunakan.
- Hanya nombor positif akan memulakan kiraan detik. Nilai `0` yang dikembalikan menandakan kod belum dihantar; jika ralat tercetus, butang akan memaparkan arahan untuk cuba semula. Semasa penghantaran, butang memaparkan animasi [Load](https://webc.site/zh/ui/Load). Selepas berjaya, ia memaparkan "Telah dihantar" dan [kiraan detik lingkaran](https://webc.site/zh/ui/Countdown). Mesej penghantaran semula boleh dilihat melalui tetikus, sentuhan ringan atau fokus papan kekunci. Penghantaran tidak boleh diulang semasa proses penghantaran dan kiraan detik sedang berjalan. Apabila komponen dinyahpasang, permintaan penghantaran akan dibatalkan.
- Selepas penghantaran berjaya, fokus beralih ke kotak input kod pengesahan. `code.value` ialah rentetan yang mengekalkan angka sifar di hadapan. Apabila akaun ditukar atau selepas penghantaran berjaya, kod pengesahan lama bersama mesej ralat yang sepadan akan dipadamkan. Apabila kembali ke akaun asal, baki masa akan dipulihkan.
- `unmount()` menyahpasang kedua-dua baris input, membatalkan permintaan, serta membersihkan kod pengesahan, pemasa dan pendengar.

## Borang sudah mempunyai kotak input akaun

Dalam contoh ini, `initSender` ialah `init` yang dieksport oleh komponen ini.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Kod pengesahan', 'Sila masukkan kod pengesahan dalam e-mel')
```

`account` ialah kotak input asli sedia ada yang diuruskan oleh borang. Penggunaan semula `mount` yang sama membolehkan kiraan detik dikekalkan merentasi borang. Untuk log masuk SMS, pendaftaran dan penetapan semula kata laluan, cipta penghantar secara berasingan supaya setiap satunya mempunyai pemasaan yang bebas.

Apabila menggabungkan [InputPhone](https://webc.site/zh/ui/InputPhone), gunakan `mount(form, phone.input, phone.number)`. Parameter ketiga yang pilihan ialah fungsi untuk membaca rentetan akaun; penghantaran, pengesanan perubahan akaun dan kiraan detik semuanya menggunakan nombor lengkap yang dikembalikan oleh fungsi ini.
