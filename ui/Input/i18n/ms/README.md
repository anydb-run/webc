# Kotak input kaca cecair dengan label terapung

Kotak input dengan label terapung yang dilaksanakan sepenuhnya menggunakan CSS. Apabila tiada input, label dipaparkan di tengah sebagai petunjuk placeholder; apabila difokuskan atau sudah mempunyai kandungan, ia mengecil dan beralih ke atas dengan lancar. Fungsi pemasangan ringan turut dieksport untuk menyegarkan label dan petunjuk di tempat sedia ada semasa menukar bahasa, tanpa kehilangan kandungan input dan fokus.

## Perkara Penting Pengintegrasian

Pemasangan hanya memerlukan bekas. Secara lalai, kotak teks kosong akan dijana. `init(label, hint?)` menetapkan label terapung dan petunjuk fokus sekali gus; nilai input, keperluan wajib, dan status dinyahaktifkan dikawal terus melalui kotak input asli. Panggil `unmount()` sebelum membuang borang.

Kata laluan boleh menggunakan [InputPassword](https://webc.site/zh/ui/InputPassword), manakala kod pengesahan boleh menggunakan [InputCode](https://webc.site/zh/ui/InputCode). Kedua-dua kotak kata laluan dan kotak kod pengesahan yang dipautkan kepada akaun sedia ada mengembalikan `[input, init, unmount]`.

## Contoh penggunaan

```js
const [in_email, initEmail, un_email] = Input(form, '', 'email'),
  [in_pass, initPass, un_pass] = InputPassword(form),
  [in_url, initUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    initEmail(email)
    initPass(pass, pass_hint(8))
    initUrl(verify_url)
  })
```

Struktur berikut boleh ditulis terus dalam halaman HTML statik untuk menggunakan semula gaya CSS tulen:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Antara muka dan parameter

- `Input(dom, val = '', type = 'text', cls = '')`: Memasang `<label class="Input">` ke dalam `dom` dan mengembalikan `[ipt, init, unmount]`
- `ipt`: Elemen `<input>` asli; `.value` boleh dibaca atau ditulis secara terus, atau `.disabled = true` boleh ditetapkan
- `init(label, hint?)` mengemas kini teks di tempat, sambil mengekalkan kandungan input dan fokus. Apabila petunjuk ditinggalkan, petunjuk lama akan dibersihkan, tetapi ruang yang diperlukan untuk penukaran status CSS akan dikekalkan.
- `unmount()`: Menyahpasang nod dan membersihkan sumber

## Penerangan kelas gaya dan keadaan

- `.Input`: Kotak input penanda kaca cecair dengan ketinggian lalai `52px`, menyokong kedudukan logik RTL dan lingkaran fokus semasa terapung
- `.Input.Sm`: Versi padat dengan ketinggian `42px` dan bucu bulat `10px`, sesuai untuk bar alat dan baris gabungan borang
- `.Input.Mono`: Menukar kandungan input kepada fon monospasi `--font-mono`, manakala label kekal menggunakan fon sans-serif biasa
- `.Input.Err`: Keadaan pengesahan ralat; sempadan, lingkaran fokus, kursor dan label terapung semuanya ditukar kepada warna merah amaran
- `input:disabled`: Secara automatik memaparkan latar belakang kelabu lutsinar dan kursor lumpuh untuk keadaan dinyahaktifkan

## Kotak Input Gabungan

- `.InputStack` menyusun kawalan borang secara menegak, supaya petunjuk ralat muncul betul-betul di bawah kotak input yang berkaitan. Jarak boleh diubah melalui `--input-gap`.
- `.InputRow` memaparkan kotak input bersebelahan dengan kawalan seperti pemilih kod negara dan butang kod pengesahan, dengan kotak input mengambil baki lebar.
- `inputAction` diimport secara lalai daripada `Input/action.js` untuk digunakan bersama [Btn](https://webc.site/zh/ui/Btn). `inputAction(dom, icon, value?, type?, cls?)` mengembalikan `{ input, init, row, button, unmount }`. Hantar nama kelas ikon butang, kemudian tetapkan nama aksesibiliti dan tindakan klik untuk butang tersebut. Suis paparan kata laluan dan pemilih tarikh berkongsi struktur ini.
- Apabila baris gabungan ditambah dengan `.InputGroup`, petunjuk ralat akan diletakkan di bawah keseluruhan baris. Kod negara, butang kod pengesahan, dan suis paparan kata laluan akan kekal di kedudukan asal.

## Petunjuk Ralat

Petunjuk lama disembunyikan semasa pengguna menaip. Kandungan yang telah diisi akan disemak formatnya apabila kehilangan fokus; medan wajib yang kosong akan dipaparkan semasa penyerahan atau apabila `reportValidity()` dipanggil. Apabila beberapa medan ralat serentak, fokus akan kembali ke medan ralat pertama. Petunjuk dipautkan ke kotak input melalui `aria-errormessage`, sambil mengekalkan `aria-describedby` yang sedia ada.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'Nama pengguna tidak boleh mengandungi @' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Nama pengguna')
inputRequired(name)
```

- `inputRequired(input)` menetapkan medan sebagai wajib. Untuk kotak teks biasa tanpa format tersuai, ia juga akan menyekat kandungan yang hanya terdiri daripada ruang kosong. Untuk kata laluan, ruang kosong yang dimasukkan oleh pengguna akan dikekalkan.
- `inputValidity(input, message, show?)` mengemas kini pengesahan asli serta-merta dan mengembalikan petunjuk yang sedang dipaparkan. Hantar `false` semasa menaip untuk menangguhkan paparan; hantar `true` untuk situasi yang memerlukan petunjuk segera, seperti pemilihan fail yang salah. Apabila menukar bahasa, tinggalkan parameter ketiga untuk mengekalkan status paparan. Rentetan kosong akan membersihkan ralat tersuai, manakala pengesahan wajib dan format asli tetap berkuat kuasa.
- `Input` memautkan petunjuk secara automatik. Untuk kawalan asli yang berasingan, panggil `const unbind = inputFeedback(input)` selepas pemasangan, contohnya untuk pemilih fail avatar. Panggil `unbind()` sebelum membuang.
- Hasil yang ditentukan oleh beberapa medan boleh diwujudkan menggunakan `errorBox('EditError')` untuk mencipta nod petunjuk peringkat borang. Borang akan menulis teks ke dalamnya apabila berlaku kegagalan, dan membersihkannya apabila pengguna menaip semula atau mencuba lagi. Ralat rangkaian dan kegagalan penyimpanan tidak akan mengubah status kesahan asli medan.
