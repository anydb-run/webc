# Bergerak ke hadapan dan kembali dalam bekas yang sama

Setiap kali halaman seterusnya dibuka, nod dan pendengar dari halaman sebelumnya dibersihkan dahulu. Apabila kembali, fungsi yang ditetapkan dipanggil untuk membina semula halaman; kandungan borang seperti kata laluan dan kod pengesahan tidak disimpan dalam cache.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Butiran' : 'Senarai', 'Kembali ke senarai')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Lihat butiran')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` memasang halaman baharu dan mengembalikan `[header, un_li]`. Tambah fungsi pembersihan halaman ini ke dalam `un_li`.
- Apabila tajuk diperlukan, panggil `header()` sekali. Gunakan `init(title, backLabel)` untuk mengemas kini teks, atau letakkan bar tab ke dalam `head`. Panggil `setBack(fn)` untuk mengubah tindakan kembali; hantar `undefined` untuk menyembunyikan butang kembali.
- `nav.back()` berfungsi sama seperti mengklik butang kembali. Apabila meninggalkan bekas, panggil `nav.unmount()`.
