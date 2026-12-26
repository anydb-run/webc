# Kotak input nombor telefon yang boleh dicari mengikut kod negara atau rantau

Gunakan [SelectSearch](https://webc.site/zh/ui/SelectSearch) untuk menapis mengikut kod dial, nama rantau dalam bahasa semasa, nama Inggeris atau kod rantau dua digit. Tekan kekunci atas/bawah untuk memilih, Enter untuk mengesahkan, dan Esc untuk membatalkan. Anda juga boleh menampal nombor penuh yang bermula dengan tanda tambah ke dalam medan nombor telefon.

```js
const phone = InputPhone(form)
phone.init('Nombor Telefon')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('Nombor Telefon', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- Parameter ketiga bagi `InputPhone(dom, value = '', selected = '')` menentukan rantau dan kod dial. Nilai awal boleh diisi dengan nombor tempatan atau nombor penuh yang bermula dengan +; nombor penuh akan dipecahkan mengikut kod dial terpanjang.
- `init(label, hint?)` mengemas kini label dan petunjuk nombor telefon secara setempat. Apabila menukar bahasa antara muka, nama rantau akan dikemas kini oleh `Intl.DisplayNames` pelayar.
- `input` ialah kotak input untuk nombor tempatan. Menukar kod dial juga akan mencetuskan peristiwa `input` pada kotak input ini.
- `number()` mengembalikan rentetan nombor yang mengandungi tanda tambah dan kod dial, dengan membuang ruang, kurungan dan sempang tetapi mengekalkan sifar di hadapan. Ia mengembalikan rentetan kosong jika kod dial tidak sah, nombor tempatan kosong, mengandungi aksara bukan digit, atau jumlah digit melebihi 15. Peraturan nombor bagi setiap rantau disemak oleh pihak perniagaan.
- `selection()` mengembalikan penanda pilihan yang terdiri daripada kod rantau dan kod dial, contohnya `CA+1`. Apabila memasang semula, hantar nilai ini kembali untuk membezakan rantau yang berkongsi kod dial yang sama.
- `preference()` mengembalikan penanda rantau yang telah dipilih; apabila dikesan secara automatik, ia mengembalikan rentetan kosong. Apabila memasang semula, hantar nilai ini kembali untuk mengekalkan tingkah laku padanan automatik.
- `unmount()` menutup menu lungsur turun, memutuskan pautan storan, serta membuang nod, pendengar dan langganan bahasa.

## Kod dial lalai dan ingatan tempatan

Apabila nombor dan rantau awal tidak ditentukan, rekod dengan nama yang sama akan dibaca terlebih dahulu. Jika tiada rekod, `LANG` bahasa semasa daripada [$i18n](https://webc.site/zh/ui/$i18n) akan digunakan untuk mengagak rantau yang lazim melalui [country](https://webc.site/zh/ui/country). Contohnya, `zh` memilih +86, `zh-TW` memilih +886, dan `ja` memilih +81. Jika rantau tiada dalam senarai SMS, +86 akan digunakan. Hanya kotak input kosong yang belum disunting akan mengikut pertukaran bahasa untuk menukar kod dial lalai.

Storan tempatan tidak dibaca atau ditulis secara lalai. Selepas memanggil `setName('checkout')`, `name` kotak input ialah `checkout`, dan input rantau, kod dial serta nombor tempatan terkini akan direkodkan dalam `webc:phone:checkout` melalui [storeBind](https://webc.site/zh/ui/storeBind). Instans dengan nama yang sama akan disegerakkan dalam halaman yang sama serta tab dengan sumber yang sama. Medan berasingan seperti penerima dan kenalan harus menggunakan nama yang berbeza.

Mengosongkan nombor akan mengekalkan kod dial. Panggil `setName('')` untuk menghentikan penyegerakan sambil mengekalkan nilai semasa dan rekod sedia ada. Nombor disimpan dalam teks biasa dalam pelayar; gunakannya dengan berhati-hati pada peranti kongsi.

## Sumber kod dial

Kod dial disusun berdasarkan [Kod Telefon Antarabangsa Alibaba Cloud](https://help.aliyun.com/zh/sms/product-overview/dialing-codes), dan [kod dial Caribbean Belanda +599](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26) ditambah mengikut [Senarai Destinasi SMS](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland). Senarai ini disimpan secara tempatan; julat penghantaran sebenar bergantung pada status pengaktifan perkhidmatan SMS.
