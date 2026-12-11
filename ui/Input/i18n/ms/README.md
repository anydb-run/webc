# Kotak input kaca cecair dengan label terapung

Kotak input dengan label terapung yang dilaksanakan sepenuhnya menggunakan CSS. Apabila tiada input, label dipaparkan di tengah sebagai petunjuk placeholder; apabila difokuskan atau sudah mempunyai kandungan, ia mengecil dan beralih ke atas dengan lancar. Fungsi pemasangan ringan turut dieksport untuk menyegarkan label dan petunjuk di tempat sedia ada semasa menukar bahasa, tanpa kehilangan kandungan input dan fokus.

## Contoh penggunaan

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

Struktur berikut boleh ditulis terus dalam halaman HTML statik untuk menggunakan semula gaya CSS tulen:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Antara muka dan parameter

- `Input(dom, val = '', type = 'text', cls = '')`: Memasang `<label class="Input">` pada `dom` dan mengembalikan `[ipt, set, unmount]`
- `ipt`: Elemen `<input>` asli; `.value` boleh dibaca atau ditulis secara terus, atau `.disabled = true` boleh ditetapkan
- `set(label, hint?)`: Mengemas kini teks label terapung di tempat sedia ada; jika `hint` dihantar, petunjuk sekunder semasa fokus juga dikemas kini serentak (jika tidak dihantar atau bernilai kosong, `' '` dikekalkan secara automatik untuk mencetuskan penukaran keadaan CSS)
- `unmount()`: Menyahpasang nod dan membersihkan sumber

## Penerangan kelas gaya dan keadaan

- `.Input`: Kotak input penanda kaca cecair dengan ketinggian lalai `52px`, menyokong kedudukan logik RTL dan lingkaran fokus semasa terapung
- `.Input.Sm`: Versi padat dengan ketinggian `42px` dan bucu bulat `10px`, sesuai untuk bar alat dan baris gabungan borang
- `.Input.Mono`: Menukar kandungan input kepada fon monospasi `--font-mono`, manakala label kekal menggunakan fon sans-serif biasa
- `.Input.Err`: Keadaan pengesahan ralat; sempadan, lingkaran fokus, kursor dan label terapung semuanya ditukar kepada warna merah amaran
- `input:disabled`: Secara automatik memaparkan latar belakang kelabu lutsinar dan kursor lumpuh untuk keadaan dinyahaktifkan
