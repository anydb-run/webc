# Gabungkan tetapan akaun mengikut keperluan

Gunakan `init(load)` untuk mencipta halaman tetapan, kemudian `push` medan mengikut urutan paparan. Setiap instans dikonfigurasikan secara berasingan; medan yang tidak ditambah tidak akan dipaparkan. Konfigurasi minimum hanya memerlukan satu medan.

```js
const settings = init(load).push(nameField(rename))
```

Apabila halaman tetapan dibuka, `Load` dipaparkan terlebih dahulu. Selepas data sedia, ringkasan akan ditunjukkan. Menu dan kotak pengesahan padam hanya dimuatkan apabila senarai kenalan dibuka; `Load` dipaparkan semasa memuatkan. Komponen input nombor telefon, kod pengesahan, kata laluan atau pemotongan gambar yang sepadan hanya dimuatkan apabila halaman suntingan dibuka. Semasa menunggu, pengguna boleh kembali; hasil yang lewat tidak akan menindih halaman semasa.

Suis "Avatar sedia ada" dalam demonstrasi digunakan untuk membandingkan dua cara akses: muat naik dan pemotongan. Apabila dimatikan dan dihidupkan semula, avatar yang disimpan kali terakhir akan dipulihkan. Suis ini hanya mempengaruhi demonstrasi; semasa integrasi, status paparan ditentukan oleh alamat avatar dalam data.

## Medan gabungan

`push(...field_li)` mengembalikan fungsi pemasangan yang sama dan menyokong panggilan berantai. Medan yang ditambah semasa halaman sedang dibuka akan mengekalkan input sedia ada dan kiraan detik kod pengesahan.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` ialah `init` bagi [Auth](https://webc.site/zh/ui/Auth). Anda juga boleh terus memanggil `const unmount = settings(dom, uid, onSaved, onBack)`. Apabila `onBack` dihantar, butang kembali akan dipaparkan pada halaman utama. Selepas simpanan berjaya, `onSaved` pilihan akan dipanggil untuk memaklumkan luaran supaya menyegarkan semula senarai akaun. Apabila meninggalkan halaman, panggil `unmount()`.

## Kaedah suntingan

- Apabila tiada avatar, "Avatar" akan dipaparkan. Klik teks atau ikon pensel untuk terus memilih gambar. Apabila avatar sedia ada, klik gambar atau ikon pensel untuk masuk ke [ImgCrop](https://webc.site/zh/ui/ImgCrop), di mana anda boleh memotong semula atau menukar gambar. Avatar hanya dikemas kini selepas disimpan.
- Nama pengguna disunting di tempat menggunakan [InlineEdit](https://webc.site/zh/ui/InlineEdit). Tekan Enter untuk menyimpan, Esc untuk membatalkan.
- Kata laluan dan maklumat hubungan disunting pada halaman berasingan. Apabila kembali, kandungan yang belum dihantar akan dibuang. Halaman utama tetapan hanya memaparkan e-mel utama dan nombor telefon utama.

## Baca data

`load(uid, signal)` mengembalikan `[nama pengguna, senarai e-mel, senarai nombor telefon, alamat avatar, sama ada kata laluan telah ditetapkan]`. Setiap maklumat hubungan berbentuk `[nilai, sama ada utama]`. Setiap jenis maklumat hubungan hanya mempunyai satu item utama; senarai kosong diwakili oleh `[]`, manakala ketiadaan avatar diwakili oleh rentetan kosong. Jangan kembalikan kata laluan.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` ialah ID pengguna bagi baris yang membuka tetapan, dan mungkin berbeza daripada akaun semasa. Pelayan harus menyemak status log masuk dan kebenaran operasi berdasarkan ID ini. Jika pemuatan gagal, ia boleh dicuba semula. Apabila meninggalkan halaman tetapan, pemuatan akan dibatalkan dan hasil yang lewat akan diabaikan.

## Simpan data

Fungsi balik boleh mengembalikan hasil secara terus atau mengembalikan Promise. Kecuali untuk muat naik dan penghantaran kod pengesahan, simpanan yang berjaya mengembalikan `1`, penolakan mengembalikan `0`, manakala ralat permintaan akan dicampakkan terus. Apabila gagal, input dikekalkan. Semasa simpanan, penghantaran berulang dilarang. Selepas fungsi balik dipanggil atau tetingkap timbul ditutup, operasi yang telah dihantar akan terus dilaksanakan; jika berjaya, luaran tetap dimaklumkan untuk menyegarkan semula.

- `rename(uid, name)` menyimpan nama pengguna yang telah dipotong ruang kosong di hadapan dan belakang, yang sepadan dengan nama paparan dalam senarai akaun.
- `upload(uid, file)` menerima fail PNG bersaiz 512 × 512 selepas pemotongan. Jika berjaya, ia mengembalikan alamat avatar yang boleh dipaparkan; jika gagal, ia mengembalikan rentetan kosong. Anda boleh menggunakan `avatarField(upload, renderAvatar)` untuk menyesuaikan paparan avatar; `renderAvatar(dom, url)` mengembalikan fungsi nyahpasang. Alamat avatar perlu boleh dibaca oleh kanvas. Jika nilai yang dipaparkan ialah pengecam sumber, anda boleh menghantar parameter ketiga `source(value, container)` untuk mengembalikan alamat gambar yang boleh dibaca.
- Parameter keempat `avatarField(upload, renderAvatar, source, min_size)` boleh menentukan panjang sisi pemotongan minimum pada gambar asal. Secara lalai, ia dipaparkan 2 kali ganda saiz untuk mengekalkan 256 piksel. Apabila menggunakan paparan lalai, ia boleh ditulis sebagai `avatarField(upload, undefined, undefined, 320)`. Jika penyahkodan gambar gagal atau saiz tidak mencukupi, simpanan tidak dapat dilakukan.
- `changePassword(uid, current, next)` mengubah kata laluan. Apabila kata laluan ditetapkan buat kali pertama, `current` ialah rentetan kosong. Antara muka menyemak dua kali kata laluan baharu, manakala pelayan mengesahkan kata laluan semasa dan kata laluan baharu.

## Pelbagai e-mel dan nombor telefon

Kedua-dua jenis maklumat hubungan menggunakan set operasi yang sama. Kali pertama pensel diklik, ia akan terus menambah entri baharu. Apabila rekod sedia ada, klik pensel untuk masuk ke senarai pengurusan; butang tambah di bahagian bawah boleh digunakan untuk menambah lebih banyak rekod. Setiap rekod boleh disunting. Menu item lain boleh digunakan untuk menetapkan item sebagai utama atau mengesahkan pemadaman. Untuk memadam item utama, tetapkan item lain sebagai utama terlebih dahulu.

- `send(uid, value, signal)` menghantar kod pengesahan ke e-mel atau nombor telefon baharu, dan mengembalikan bilangan saat menunggu sebelum boleh menghantar semula. Jika penghantaran gagal, ia mencampakkan ralat. Apabila suntingan dibatalkan, penghantaran akan dihentikan. Nombor telefon mengandungi kod negara, contohnya `+8613900000000`.
- `save(uid, previous, value, code)` mengesahkan serta menambah atau menggantikan maklumat hubungan. Apabila menambah, `previous` ialah rentetan kosong, dan entri pertama secara automatik menjadi entri utama. Apabila menggantikan, status utama yang asal dikekalkan.
- `primary(uid, value)` menetapkan nilai yang ditentukan sebagai satu-satunya item utama bagi jenis tersebut. Item utama yang asal dikekalkan sebagai item biasa.
- `remove(uid, value)` memadam item bukan utama.

## Lanjutan

`settings.push(customField)` menambah komponen tersuai. `customField(dom, uid, profile, onSaved, open)` menerima nod pemasangan, ID pengguna, data semasa, fungsi balik penyegaran dan fungsi untuk membuka halaman sub. Komponen ini boleh menggabungkan [EditRow](https://webc.site/zh/ui/EditRow). Selepas simpanan berjaya, panggil `onSaved?.()`, dan kembalikan fungsi nyahpasang untuk melepaskan pendengar dan sumbernya.

Panggil `open(view)` untuk masuk ke halaman sub. `view(body, setTitle, back)` memasang kandungan dalam `body`, memanggil `setTitle(text)` untuk mengemas kini tajuk, dan mengembalikan fungsi nyahpasang. Apabila simpanan berjaya atau dibatalkan, `back()` akan dipanggil. Halaman berbilang lapisan boleh menggunakan `open(view, previous)` untuk menentukan cara membina semula halaman sebelumnya; jika tidak dinyatakan, ia akan kembali ke halaman utama tetapan.
